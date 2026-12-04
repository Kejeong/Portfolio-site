---
title: "꽃다발 주문 서비스 기획서"
date: 2026-09-01
order: 20
series: 사이드 프로젝트
tags: [기획, Redis]
summary: "인증, Redis 캐싱, 동시성 제어, 배포까지 다루는 꽃다발 주문 사이드 프로젝트 기획"
source: notion
---

#### 꽃다발 주문 서비스 — 사이드 프로젝트 기획서

---

### 목차

1. 프로젝트 개요
1. 핵심 기능 (MVP 범위)
1. 기술 스택
1. 데이터 모델 (ERD)
1. Redis 활용 전략
1. 인증/보안 설계
1. API 설계
1. 일정
1. 문서화 체크리스트

---

### 1. 프로젝트 개요

| 항목 | 내용 |
| --- | --- |
| 프로젝트명 | Blossom Order — 꽃다발 주문 서비스 |
| 목표 | 단일 서버 아키텍처에서 인증 · 캐싱 · 동시성 제어 · 배포를 아우르는 백엔드 사이클 완주 |
| 기간 | 2~3주 |
| 배포 형태 | Docker Compose 기반 (앱 + PostgreSQL + Redis), 클라우드 프리티어 인스턴스 |

**증명하려는 역량**

- JPA 연관관계 설계와 N+1 문제 해결
- Redis를 캐싱 + 동시성 제어(재고) + 중복 방지에 실무형으로 적용
- JWT 기반 인증 구조 직접 설계
- Docker 기반 환경 일관성 확보 및 실배포 완주
- 꽃말·상황별 태그 등 도메인 지식을 데이터 모델에 반영하는 기획력

**구조 선택 이유**
서비스 분리(MSA)보다 단일 서버로 깊이 있게 완성하는 쪽을 택했다. 2~3주라는 기간 안에는 기능의 깊이(동시성 제어, 캐싱 전략, 트러블슈팅)가 구조의 화려함보다 포폴 임팩트가 크고, 서비스 디스커버리·분산 트랜잭션 같은 MSA의 핵심 난제는 3주 후 수강하는 Spring MSA 심화 과정에서 제대로 다룰 예정이다. 이 프로젝트를 그 과정 이후 MSA + Kubernetes 구조로 확장하는 것을 후속 계획으로 남겨둔다.

---

### 2. 핵심 기능 (MVP 범위)

| 기능 | 설명 | 기술 포인트 |
| --- | --- | --- |
| 회원가입 / 로그인 | 이메일 기반 가입, 로그인 시 JWT 발급 | Spring Security, BCrypt, JWT |
| 상품 목록 / 상세 | 카테고리(꽃다발·화환·꽃바구니·식물)별 조회, 색상·꽃말·가격 표시 | JPA 페이징, Redis 캐싱 |
| 상품 필터링 | 상황별(생일·기념일·졸업·근조) · 색상별 필터 | 쿼리 최적화 |
| 장바구니 | 담기 / 수량 변경 / 삭제 | Redis Hash |
| 주문 생성 | 배송 희망일자·시간대, 메시지카드 문구 포함, 재고 차감 | Redis 원자 연산 |
| 주문 중복 방지 | 결제 연타·재시도 차단 | Redis SETNX + TTL |
| 주문 내역 조회 | 내 주문 목록/상세 | JPA 연관관계, N+1 해결 |
| 인기 꽃다발 랭킹 *(선택)* | 조회수·판매량 기반 실시간 랭킹 | Redis Sorted Set |

축소가 필요하면 인기 랭킹 → 시즌 이벤트 → 상황별 필터 순으로 제외한다.

---

### 3. 기술 스택

| 영역 | 기술 |
| --- | --- |
| Backend | Spring Boot, Spring Security, Spring Data JPA |
| DB | PostgreSQL (개발·배포 동일 DB 사용) |
| Cache | Redis — 캐싱, 재고 카운터, 중복 방지, 장바구니 |
| 인증 | JWT (Access + Refresh, Refresh는 Redis 저장) |
| 인프라 | Docker, Docker Compose (멀티스테이지 빌드) |
| Frontend | React |
| 배포 | AWS EC2 프리티어 / Oracle Cloud 무료 인스턴스 |
| CI/CD | GitHub Actions |
| API 문서 | Swagger (springdoc-openapi) |

> 운영 DB와 동일한 PostgreSQL로 Testcontainers를 활용하는 것을 권장한다. 방언(dialect) 차이로 인한 버그를 사전에 방지할 수 있다.

---

### 4. 데이터 모델 (ERD)

```mermaid
erDiagram
    USER ||--o{ ORDER : places
    USER ||--o{ CART_ITEM : has
    PRODUCT ||--o{ CART_ITEM : includes
    PRODUCT ||--o{ ORDER_ITEM : includes
    ORDER ||--|{ ORDER_ITEM : contains

    USER {
        Long id PK
        String email
        String password
        String nickname
        LocalDateTime createdAt
    }
    PRODUCT {
        Long id PK
        String name
        String category
        String colorTag
        String flowerMeaning
        String occasionTag
        int price
        int stock
    }
    ORDER {
        Long id PK
        Long userId FK
        String status
        String deliveryDate
        String deliveryTimeSlot
        String messageCard
        int totalPrice
        LocalDateTime orderedAt
    }
    ORDER_ITEM {
        Long id PK
        Long orderId FK
        Long productId FK
        int quantity
        int price
    }
    CART_ITEM {
        Long id PK
        Long userId FK
        Long productId FK
        int quantity
    }
```

`flowerMeaning`, `occasionTag`는 도메인 특화 필드로, 기획 의도를 설명하기 좋은 지점이다. 장바구니는 DB 테이블이 아닌 **Redis Hash**(`cart:{userId}`)로 구현한다.

---

### 5. Redis 활용 전략

| 용도 | 자료구조 | 키 예시 | 설명 |
| --- | --- | --- | --- |
| 상품 조회 캐싱 | String | `product:{id}` | `@Cacheable`, TTL 5~10분 |
| 장바구니 | Hash | `cart:{userId}` | 필드=productId, 값=수량 |
| Refresh Token | String | `refresh:{userId}` | TTL = 토큰 만료 시간 |
| 재고 동시성 제어 | Counter | `stock:{productId}` | `DECR` 원자 연산, 음수 시 주문 거부 |
| 주문 중복 방지 | String | `idem:{key}` | `SETNX` + TTL 5초 |
| 인기 꽃다발 랭킹 | Sorted Set | `ranking:product:view` | `ZINCRBY` / `ZREVRANGE` |

**검증 방법**

- 멀티스레드 테스트로 오버셀 재현 → 해결 과정 기록
- 캐싱 적용 전/후 응답 속도 비교 수치화

---

### 6. 인증/보안 설계

- Access Token: 30분 만료, `Authorization` 헤더 전달
- Refresh Token: 2주 만료, Redis 저장 및 TTL 자동 만료
- 로그아웃 시 Redis에서 Refresh Token 삭제
- 비밀번호 BCrypt 해싱
- Spring Security FilterChain에 JWT 검증 필터 추가

---

### 7. API 설계

| 구분 | Method | Endpoint | 설명 |
| --- | --- | --- | --- |
| 인증 | POST | `/api/auth/signup` | 회원가입 |
| 인증 | POST | `/api/auth/login` | 로그인, 토큰 발급 |
| 인증 | POST | `/api/auth/reissue` | Access Token 재발급 |
| 상품 | GET | `/api/products` | 목록 조회 (필터, 페이징) |
| 상품 | GET | `/api/products/{id}` | 상세 조회 |
| 장바구니 | GET/POST/DELETE | `/api/cart` | 조회/추가/삭제 |
| 주문 | POST | `/api/orders` | 주문 생성 |
| 주문 | GET | `/api/orders/{id}` | 주문 상세 조회 |

세부 스펙은 Swagger로 자동 문서화한다.

---

### 8. 일정

| 주차 | 목표 |
| --- | --- |
| 1주차 | 상품 필드 설계, ERD/API 설계, 프로젝트 세팅(PostgreSQL 연동), JWT 인증 구현 |
| 2주차 | 상품/장바구니/주문 구현, Redis 캐싱·동시성·중복방지 적용, 테스트 작성 |
| 3주차 | Docker화, 배포, React 연동, 문서화 및 성능 수치 정리 |

---

### 9. 문서화 체크리스트

- [ ] 아키텍처 다이어그램
- [ ] 기술 선택 이유 (모놀리식을 택한 이유 포함)
- [ ] 도메인 스토리텔링 (플로리스트 경험 → 기능 설계)
- [ ] 트러블슈팅 기록 (N+1, 동시성 이슈)
- [ ] 성능 개선 수치 (캐싱 전/후 비교)
- [ ] 배포 URL + 실행 방법
- [ ] 향후 확장 방향 (심화 과정 수강 후 MSA + Kubernetes 무중단 배포로 전환하는 시즌 2 계획)
