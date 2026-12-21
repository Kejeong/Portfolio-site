---
title: kafka-basic
date: 2026-12-19
category: BackEnd
tags: []
cover:
summary:
draft: false
---
### Kafka 특징

- 데이터의 실시간 스트리밍 및 이벤트 처리에 활용된다.
- 대규모 분산 시스템에서 안정적이고 확장 가능한 메시지 큐와 이벤트 스트리밍 플랫폼으로 사용되어, 데이터의 실시간 처리 및 분석에 사용된다.
- 분산 이벤트 스트리밍 플랫폼 이다.
- 서비스 간에 메시지(이벤트)를 발행/구독 하는 방식으로 주고 받으며, 메시지를 디스크에 저장해 두기 때문에 나중에 다시 읽거나 재처리 할 수 있습니다. 
- 높은 처리량, 확장성, 내구성이 강점이다.

### 주로 어디에 사용되나? 
1. 서비스 간 비동기 통신 (MSA)
2. 이벤트 기반 아키텍처
3. 로그/지표 수집 파이프라인
4. 실시간 스트림 처리
5. CDC
6. Outbox 패턴

### 3. 핵심 구성요소

|구성요소|설명|
|---|---|
|**Broker**|메시지를 저장하고 전달하는 Kafka 서버. 여러 대가 모여 **Cluster**를 구성|
|**Topic**|메시지를 분류하는 논리적 채널 (예: `order-created`)|
|**Partition**|Topic을 쪼갠 물리적 단위. 병렬 처리와 확장의 핵심. **파티션 내부에서만 순서 보장**|
|**Offset**|파티션 내 메시지의 순번. Consumer가 어디까지 읽었는지 기록하는 위치값|
|**Producer**|메시지를 Topic에 발행하는 클라이언트|
|**Consumer**|메시지를 읽어가는 클라이언트|
|**Consumer Group**|같은 `group.id`를 가진 Consumer 묶음. 파티션을 나눠 분담 처리|
|**Replica (Leader/Follower)**|파티션 복제본. Leader가 읽기/쓰기를 처리하고 Follower가 복제|
|**Controller / KRaft**|클러스터 메타데이터와 리더 선출 관리. 과거엔 ZooKeeper, 현재는 내장 **KRaft** 사용|
|**Key**|메시지 키. 같은 키는 같은 파티션으로 가서 순서 보장|


```mermaid
sequenceDiagram
    participant U as 고객
    participant O as 주문 서비스<br/>(Producer)
    participant K as Kafka<br/>Topic: order-created
    participant S as 재고 서비스<br/>(Group: stock)
    participant N as 알림 서비스<br/>(Group: notify)
    participant P as 포인트 서비스<br/>(Group: point)

    U->>O: 주문하기
    O->>O: 주문 DB 저장
    O->>K: 이벤트 발행 (key=orderId 1001)
    K-->>O: ack (저장 완료)
    O-->>U: 주문 접수 완료 (여기서 바로 응답)

    par 각 그룹이 독립적으로 가져감
        K->>S: pull → 재고 차감
        S->>K: offset 커밋
    and
        K->>N: pull → 알림 발송
        N->>K: offset 커밋
    and
        K->>P: pull → 포인트 적립
        P->>K: offset 커밋
    end
```
Kafka가 없을 땐 주문 서비스가 결제, 재고, 알림, 포인트 등 서비스를 하나씩 직접 호출해야 한다.
알림서비스가 죽으면 주문 자체가 실패할 수 있고, 서비스를 추가할 때마다 주문 서비스 코드를 고쳐야 한다.

하지만, Kafka가 있다면, 주문 서비스는 주문이 생성됐다는 사실을 Kafka에 한 번만 던지고 끝낸다.

단계별 내용
1. 발행 (Producer)
	주문서비스가 메시지를 order-created 토픽에 보낸다.
	 ```java
	 key: "1001"
	 value: { "orderId": 1001, "userId": 7, "amount": 30000 }
	 ```

2. 파티션 선택 (Key의 역할)
	 토픽이 파티션 3개라면 orderId를 해시해서 파티션이 정해진다.
	 ex) 
	 - 주문 1001의 이벤트(생성, 결제완료, 취소)는 항상 같은 파티션으로 간다.
	 - 그래서 같은 주문의 이벤트는 순서가 보장된다. 
	 - 다른 주문(1002,1003)이 발행될 경우 다른 파티션으로 가서 동시에 병렬 처리가 된다.

3. 소비 (Consumer Group)
	 - 재고/알림/포인트 서비스는 각각 다른 group.id를 쓴다. 그래서 같은 메시지를 세 서비스 모두 받는다.
	 - 같은 그룹 안에서는 나눠서 가녀간다. 알림 서비스 인스턴스가 3대면 파티션 3개를 하나씩 맡는다. 이것이 부하 분산이다.

4. Offset 커밋
	 알림 서비스가 메시지를 다 처리했다면 어디까지 했는지 기록한다. 서버가 죽었다 살아나도 그 다음부터 이어서 처리한다.

### 장애가 나면?

| 상황                | Kafka에서는                               |     |
| ----------------- | -------------------------------------- | --- |
| 알림 서비스가 1시간 죽음    | 주문은 정상 동작. 복구 후 쌓인 메시지를 이어서 처리         |     |
| 알림 서비스 인스턴스 1대 죽음 | Rebalance로 남은 인스턴스가 그 파티션을 넘겨받음        |     |
| Broker 1대 죽음      | Follower가 새 Leader가 되어 계속 서비스          |     |
| 처리 중 예외 발생        | 재시도 후 계속 실패하면 DLT(실패 전용 토픽)로 격리        |     |
| 같은 메시지가 두 번 옴     | 정상 상황. `orderId`로 중복 체크해서 **멱등 처리** 필요 |     |


![[Pasted image 20261221184054.png]]