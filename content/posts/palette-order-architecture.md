---
title: 주문쪽 설계
date: 2026-12-04
category: BackEnd
tags:
  - 주문
  - 결제
  - 팔레트
cover: 주문 코드 설계
summary:
draft: false
---


# 주문(Order) 컨텍스트 설계: 코드 구조와 흐름

## 요약

- 팔레트 BE의 주문 컨텍스트(`market-service`의 `boundedContext/order`)를 코드 구조, 상태 전이, 주요 흐름, 다른 서비스와의 연동 순서로 정리했다.
- 구조는 `in / app / domain / out` 4계층이고, 모든 진입은 `OrderFacade`를 거친다. 트랜잭션 경계도 Facade가 정한다. 단, HTTP 호출이 끼는 결제·재확인·환불 확인은 UseCase가 `TransactionTemplate`으로 트랜잭션을 직접 나눈다.
- 상태는 8개(`CREATED`, `PAYING`, `PAYMENT_FAILED`, `PAID`, `CONFIRMED`, `CANCELED`, `RETURN_REQUESTED`, `RETURNED`)이고, 상태 규칙은 `Order` 엔티티 안에 있다.
- 다른 서비스로는 Outbox → Kafka 이벤트(`OrderPaidEvent`, `OrderConfirmedEvent`, `OrderReturnedEvent`)를 보내고, 배송 완료는 `delivery.events` 토픽으로 받는다.
- 같은 대화에서 다룬 것: 설치된 Matt Pocock 스킬 확인, 작업 중인 용어집 파일, 서버 실행 방법, 오류 코드를 400/402/409로 나누는 기준.

## 주요 내용

### 1. 코드 구조

경로: `market-service/src/main/java/com/backend/boundedContext/order` (Java 파일 약 95개, 5,800줄)

| 계층       | 역할          | 주요 파일                                                                                                                                                                                                                                                |
| -------- | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `in`     | 외부 진입점      | `ApiV1OrderController`, `ApiV1CartController`, `ApiV1AdminReturnController`, `ApiV1SellerOrderItemController`, `InternalV1OrderController`, `OrderScheduler`, `OrderDeliveryEventListener`(Kafka), `OrderApiAdapter`(같은 서비스의 다른 컨텍스트용 `OrderApi` 구현) |
| `app`    | 유스케이스       | `OrderFacade`(진입점, 트랜잭션 경계), `Order*UseCase` 30개, 공통 처리 `OrderCancelSupport`·`OrderConfirmSupport`·`OrderPaymentSupport`·`OrderSupport`                                                                                                              |
| `domain` | 엔티티와 상태 규칙  | `Order`, `OrderItem`, `OrderStatusHistory`, `Cart`, `CartItem`, `OrderPolicy`, `OrderCouponPolicy`, `OrderErrorCode`, `ShippingAddress`, `ReturnItemDecision`                                                                                        |
| `out`    | 저장소와 외부 어댑터 | `OrderRepository`, `OrderItemRepository`, `CartRepository`, `OrderCouponPort` / `OrderCouponApiAdapter`, `*Specifications`                                                                                                                           |

외부 의존(포트):

| 포트 | 구현 | 방식 |
|---|---|---|
| `ProductApi` | `ProductApiAdapter` (market-service 안 product 컨텍스트) | 같은 프로세스 호출. 재고 차감·복원, 상품 잠금 |
| `MemberApi` | `market/client/MemberApiClient` | HTTP. 활성 회원 확인, 판매자 조회 |
| `PaymentApi` | `market/client/PaymentApiClient` | HTTP. 예치금 결제, 결제 취소, 결제 시도 조회 |
| `OrderCouponPort` | `OrderCouponApiAdapter` | 쿠폰 예약·사용·해제 |
| `EventPublisher` | common `global/eventPublisher` | 같은 트랜잭션에서 `outbox_event`에 저장. 릴레이가 커밋 후 Kafka로 발행 |

### 2. 상태와 전이

상태 enum은 `common/.../shared/order/dto/OrderStatus.java`, 전이 메서드는 `Order.java`에 있다. 상태를 바꿀 때마다 `changeStatus`가 `OrderStatusHistory`를 쌓는다.

```java
CREATED ─startPaying→ PAYING ─completePayment→ PAID ─confirm→ CONFIRMED
   ↑                    │                       │  ↑
   │              failPayment              requestReturn  rejectReturn
   │                    ↓                       ↓  │
PAYMENT_FAILED ←────────┘                  RETURN_REQUESTED ─approveReturn→ RETURNED
   │
CREATED / PAYMENT_FAILED ─cancel→ CANCELED
```

| 전이 | 허용되는 시작 상태 |
|---|---|
| `startPaying` | CREATED, PAYMENT_FAILED (결제 만료 전) |
| `completePayment`, `failPayment` | PAYING |
| `cancel` | CREATED, PAYMENT_FAILED (PAYING이면 `PAYMENT_IN_PROGRESS`) |
| `confirm`, `requestReturn` | PAID |
| `approveReturn` / `rejectReturn` | RETURN_REQUESTED (거절하면 PAID로 복귀) |

상태 묶음 상수(`Order`):

- `PAYMENT_PENDING_STATUSES`(결제 대기): CREATED, PAYMENT_FAILED
- 결제 미완료: + PAYING. 같은 옵션으로 새 주문을 막는다
- 진행 중: + PAID, RETURN_REQUESTED. 회원 탈퇴를 막는다

상태가 아닌 필드로 표현하는 것: 배송 완료(`deliveredAt`, `markDelivered`), 환불 완료(`refundedAt`, RETURNED + `refundedAt == null`이면 환불 대기), 환불 지연 알림(`refundAlertedAt`).

### 3. 주요 흐름

#### 3-1. 주문 생성 (`POST /api/v1/orders`, `OrderCreateOrderUseCase`)

Facade의 `@Transactional` 하나에서 실행한다.

1. 활성 회원 확인, 멱등키 검증, 내 판매자 ID 조회 (member HTTP라 장바구니 잠금 **전에** 한다)
2. 장바구니 행 잠금 (`getCartForUpdate`)
3. 같은 멱등키 주문이 있으면 그 주문을 그대로 돌려준다. 취소된 주문의 키면 409 `IDEMPOTENCY_KEY_EXPIRED`
4. 쿠폰 사용 가능 여부, 수량, 판매 가능 옵션, 본인 상품 여부, 결제 미완료 주문과 옵션 중복 검증
5. `Order.create` → 저장 → `productApi.deductStock` (재고 차감)
6. 상품 쿠폰 예약 → 배송비 결정 → 장바구니 쿠폰 예약
7. 예상 금액(`expectedTotalPrice`, 배송비 제외)이 다르면 409 `PRICE_CHANGED`. 트랜잭션 전체가 롤백된다

잠금 순서: **장바구니 → 상품·옵션(재고) → 쿠폰**. 쿠폰 쪽 작업은 상품을 먼저 잠그지 않으므로 교착이 생기지 않는다.

금액 계산 순서:

1. 상품 금액 = 단가 × 수량
2. 상품 쿠폰 할인 (항목 1개, 그 항목 금액 이하)
3. 배송비 (상품 쿠폰 할인 후 합계 기준)
4. 장바구니 쿠폰 할인 (상품 쿠폰 할인 후 합계 기준)
5. 결제 금액 = 상품 금액 합계 - 상품 쿠폰 할인 - 장바구니 쿠폰 할인 + 배송비

#### 3-2. 결제 (`POST /api/v1/orders/{orderId}/payment`, `OrderPayOrderUseCase` + `OrderPaymentSupport`)

결제는 HTTP라서 Facade가 트랜잭션을 열지 않고 **트랜잭션 두 개로 나눈다**.

1. 판매 가능 여부, 만료 시각, 예약 쿠폰 사용 가능 여부 확인
2. **트랜잭션 1**: 주문 잠금 → PAYING, 이번 시도의 멱등키와 시작 시각 기록 → 커밋
3. 트랜잭션 밖에서 `paymentApi.pay`
4. **트랜잭션 2**: 주문을 다시 잠그고, 아직 PAYING이고 같은 키일 때만 결과 반영
   - 성공: 쿠폰 사용 처리, PAID, 장바구니 삭제, `OrderPaidEvent` 발행
   - 실패·4xx 거절: PAYMENT_FAILED
   - 결과 불명(타임아웃, 5xx, 잠금 충돌 409·429): PAYING 유지 → 재확인 스케줄러가 처리
   - 결제는 됐는데 주문에 반영할 수 없음: `cancelPayment` + ERROR 로그

#### 3-3. 취소 (구매자 취소, 결제 만료, 상품 판매 중지 공통: `OrderCancelSupport`)

- 잠금 순서: **상품 → 주문**. 상품 판매 중지·삭제가 상품을 먼저 잠그기 때문에 반대로 잡으면 교착이 생긴다
- `order.cancel` → `productApi.restoreStock(ORDER_RESTORE)` → 예약 쿠폰 해제

#### 3-4. 구매 확정 (수동, 자동 7일, 반품 거절 시 즉시: `OrderConfirmSupport`)

- `order.confirm` → `OrderConfirmedEvent` 발행 (정산이 받는다)
- 자동 확정 기준: 배송 완료 후 7일. 배송지 없는 주문은 결제 완료 후 7일

#### 3-5. 반품과 환불

1. 구매자 반품 요청 (`POST /{orderId}/returns`): PAID → RETURN_REQUESTED. 배송 완료 후에만 가능
2. 관리자 승인 (`POST /api/v1/admin/returns/{orderId}/approve`): 상품 → 주문 잠금, RETURNED, 복원하기로 고른 항목만 재고 복원(`RETURN_RESTORE`), `OrderReturnedEvent` 발행. 쿠폰은 돌려주지 않는다
3. 결제 서비스가 이벤트를 받아 환불한다
4. 환불 확인 스케줄러가 `getPaymentAttempts`에서 REFUNDED를 찾아 `refundedAt`을 기록한다. 기준 시간이 지나도 없으면 ERROR 로그로 한 번 알린다

관리자 거절: RETURN_REQUESTED → PAID. 확정 기준일이 이미 지났으면 같은 트랜잭션에서 바로 구매 확정한다.

### 4. 스케줄러 (`OrderScheduler`)

모두 "대상 ID 조회(읽기 트랜잭션) → 한 건씩 잠그고 다시 확인한 뒤 처리" 패턴이다. 조회한 뒤 상태가 바뀌었을 수 있기 때문이다.

| 작업 | 대상 | 처리 |
|---|---|---|
| 자동 구매 확정 | 배송 완료 후 7일 지난 PAID | CONFIRMED + 이벤트 |
| 결제 만료 | 만료 시각 + 유예 시간이 지난 결제 대기 주문 | CANCELED, 재고·쿠폰 복구 |
| PAYING 재확인 | PAYING이 된 지 일정 시간 지난 주문 | 같은 키로 `pay`를 다시 호출해 확정. 계속 모르면 PAYING 유지 + ERROR 로그 |
| 환불 확인 | 반품 승인 후 환불 기록이 없는 주문 | `refundedAt` 기록 또는 알림 |

### 5. 다른 서비스와의 연동

| 방향 | 이벤트 / 호출 | 상대 |
|---|---|---|
| 주문 → | `OrderPaidEvent` | delivery(배송 생성), notification(알림), product(추천) |
| 주문 → | `OrderConfirmedEvent` | settlement(정산), product(추천) |
| 주문 → | `OrderReturnedEvent` | payment(환불), product(추천) |
| → 주문 | `delivery.events` (DeliveryCompletedEvent) | `OrderDeliveryEventListener` → `markDelivered` |
| → 주문 | `/internal/v1/orders/*` (active/exists, active-sales/exists, recent) | member 등. 탈퇴 가능 여부, 최근 주문 |

원칙: 이벤트로 넘긴 일의 결과는 **보낸 쪽이 다시 확인한다**. 결제 PAYING 재확인과 환불 확인 스케줄러가 이 원칙을 따른다.

### 6. 오류 코드 기준 (400 / 402 / 409)

기준은 "클라이언트가 다음에 무엇을 해야 하나"다.

| 코드  | 의미                             | 클라이언트가 할 일     |
| --- | ------------------------------ | -------------- |
| 400 | 요청 자체가 잘못됨. 언제 보내도 실패          | 입력값 수정         |
| 409 | 요청은 맞지만 지금 리소스 상태와 충돌          | 최신 상태를 다시 조회   |
| 402 | 잔액 부족 (`INSUFFICIENT_BALANCE`) | 예치금 충전 화면으로 이동 |


### 7. 기타

- 전역 스킬(`~/.claude/skills`)에 Matt Pocock 스킬 세트가 설치돼 있다: `codebase-design`, `domain-modeling`, `grilling`, `tdd`는 자동 호출, `grill-me`, `grill-with-docs`는 슬래시 명령으로만 호출
- 커밋되지 않은 용어집 초안: `GLOSSARY-MAP.md`, `docs/contexts/order/GLOSSARY.md` (주문, 금액, 상태 묶음 용어)

## 코드·명령어

서버 실행 (프로젝트 루트에서):

```bash
docker compose -f infra/compose.yaml up -d
```

```bash
cp .env.example .env
```

```bash
SPRING_PROFILES_ACTIVE=local ./gradlew :gateway:bootRun
```

```bash
SPRING_PROFILES_ACTIVE=local ./gradlew :member-service:bootRun
```

```bash
SPRING_PROFILES_ACTIVE=local ./gradlew :market-service:bootRun
```

스키마가 꼬였을 때 (로컬 데이터 삭제):

```bash
docker compose -f infra/compose.yaml down -v
```

주문 상태 enum (`common/src/main/java/com/backend/shared/order/dto/OrderStatus.java`):

```java
public enum OrderStatus {
    CREATED,
    PAYING,
    PAYMENT_FAILED,
    PAID,
    CONFIRMED,
    CANCELED,
    RETURN_REQUESTED,
    RETURNED
}
```

결제 이벤트 발행기 (`EventPublisher`, 쓰기 트랜잭션 안에서만 허용):

```java
public void publish(DomainEvent event) {
    if (!TransactionSynchronizationManager.isActualTransactionActive()
            || TransactionSynchronizationManager.isCurrentTransactionReadOnly()) {
        throw new IllegalStateException(
                "이벤트는 쓰기 트랜잭션 안에서 발행해야 합니다: " + event.getClass().getSimpleName());
    }
```

