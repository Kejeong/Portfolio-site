---
title: "Redis 정리"
date: 2026-09-01
order: 4
tags: [Redis]
summary: "Redis의 특징과 캐싱, 세션, 랭킹, 분산 락 같은 활용 사례"
source: notion
---

Redis(Remote Dictionary Server)는 메모리 기반의 key-value 저장소이다.
디스크가 아니라 RAM에 데이터를 올려두고 읽고 쓰기 때문에 속도가 매우 빠른 게 핵심 특징

**주요 특징**

- **In-memory**: 모든 데이터가 메모리에 있어서 응답 속도가 마이크로초 단위
- **다양한 자료구조 지원**: 단순 문자열뿐 아니라 List, Set, Sorted Set, Hash, Bitmap, HyperLogLog, Stream 등을 기본 제공
- **영속성(Persistence)**: RDB(스냅샷), AOF(로그 기반) 방식으로 메모리 데이터를 디스크에 백업 가능 (완전한 인메모리 DB는 아님)
- **싱글 스레드 기반**: 명령어 처리가 원자적이라 동시성 문제를 신경 쓸 일이 적음
- **Pub/Sub, TTL(만료 시간) 설정** 등 부가 기능 풍부

#### 언제 활용되나요?

**1. 캐싱 (가장 흔한 용도)**

DB 조회 결과나 API 응답을 Redis에 저장해두고, 같은 요청이 오면 DB를 거치지 않고 바로 응답. 서비스 응답 속도와 DB 부하를 동시에 개선.

**2. 세션 스토어**

로그인 세션 정보를 여러 서버가 공유해야 하는 분산 환경(로드밸런싱)에서 세션을 Redis에 중앙 저장.

**3. 실시간 랭킹/리더보드**

Sorted Set 자료구조로 점수 기반 정렬이 매우 빠름. 게임 순위표, 인기 게시글 순위 등에 활용.

**4. 메시지 큐 / Pub-Sub**

간단한 실시간 알림, 채팅, 이벤트 브로드캐스팅에 사용 (다만 안정성이 중요한 대규모 큐라면 Kafka/RabbitMQ가 더 적합).

**5. Rate Limiting (요청 제한)**

TTL과 카운터를 조합해 "1분에 N번 요청" 같은 API 호출 제한 구현.

**6. 분산 락(Distributed Lock)**

여러 서버 인스턴스가 동시에 같은 자원을 건드리지 않도록 락을 거는 용도 (Redlock 알고리즘 등).

**7. 임시 데이터 저장**

이메일 인증 코드, 비밀번호 재설정 토큰처럼 TTL이 있는 단기 데이터.

그런데 왜 레디스에 refreshToken 만 저장하는가?
토큰이 탈취되거나 악용될 경우를 대비하여 서버측에서 해당 토큰을 무효화 할 수 있는 수단을 갖기 위함

**보안**: accessToken이 탈취당하더라도, refreshToken이 없다면 새로운 accessToken을 발급받을 수 없기 때문에 refreshToken을 안전하게 보관하기 위해 레디스에 저장하였다.
**토큰 재발급 관리**: accessToken이 만료되었을 때, 서버는 저장해둔 refreshToken과 클라이언트가 보내는 refreshToken을 비교하여 유효성을 검사하고 새로운 accessToken을 발급한다. 이를 위해 refreshToken은 서버에 저장되어 있어야 한다.

- refreshToken이 만료되었을 경우, 레디스에서 어떻게 삭제하는가? **TTL(Time To Live) 설정으로 해결**
만약 refreshToken 이 만료된 경우, 사용자는 재로그인을 통해 새로운 accessToken 과 refreshToken 을 받게 된다. 이때 새로운 refreshToken 은 레디스에 저장되며, 기존 refreshToken 은 자동으로 만료된다.
이때, 레디스에서 키-값 쌍에 대해 TTL(Time To Live) 설정을 해서 TTL이 만료되면 해당 키-값 쌍은 자동으로 삭제되도록 구현하였다.

#### Redis

데이터 처리 속도가 엄청 빠른 NoSql 데이터베이스다
Key-Value 형태로 저장하는 방식

#### 장점
인메모리에 모든 데이터를 저장한다.
데이터의 처리 성능이 굉장히 빠르다.
Redis는 메모리(RAM)에 데이터를 저장하기 때문에 디스크보다 처리속도가 월등히 빠르다.

#### 주요활용사례

1. 캐싱
1. 세션 관리
1. 실시간 분석 및 통계
1. 메시지큐
1. 지리공간 인덱싱
1. 속도제한
2. 실시간 채팅 및 메시징

redis 서비스 실행 터미널 명령어
`brew services start redis`
`brew services info redis`
`brew services stop redis`

redis-cli => 레디스 실행

레디스 기본 명령어

1. 데이터 저장

```
데이터 저장
set [key이름]:[value] "eunjeong kim"
set [key이름]:[value] soccer
// 띄어쓰기 해서 저장하려면 쌍따옴표로 묶어서

데이터 조회
get [key이름]

모든 키 조회
keys *

데이터 키 삭제
del key값:name

nil => 데이터가 없음을 의미

<TTL 설정>
set [key이름]:[value] ex 30 (만료시간(초) 설정)

ttl key값:value값 (만료시간 확인)

-2를 반환하게 되는데 (key가 없어서)
-1 반환 : key값은 존재, ttl은 설정되지 않음

flushall => 모든 키값 삭제
(empty array)
```

데이터저장시에 만료시간(TTL) 을 설정할 수 있음
=> 일정 시간 후에 데이터가 삭제

인메모리의 경우, disk 보다는 용량이 작음. 그래서 저장시 만료시간을 설정

#### key 네이밍 컨벤션

> 콜론을 사용해서 계층적으로 의미를 구분해서 사용

`users:100:profileproducts:123:details`

가독성, 일관성, 검색 및 필터링 용이성, 확장성에 좋음

#### 캐시

원본 저장소보다 빠르게 가져올 수 있는 임시 데이터 저장소

브라우저에 임시로 이미지를 저장 (크롬에서도 이미지를 빠르게 불러일으키려고 )

캐싱(Caching)이란?
캐싱이란 캐시에 접근해서 데이터를 빠르게 가져오는 방식을 의미한다.

#### 캐싱할 때 사용하는 전략

- Cache Aside(= Look Aside, Lazy Loading)
- 캐시에서 데이터를 확인하고, 없다면 DB에서 데이터를 조회해오는 방식이다.
- Write Around 전략
- 데이터를 어떻게 쓸지에 대한 전략이다. (저장, 수정, 삭제)
- 데이터베이스에만 저장하는 방식, 레디스에는 저장x

하지만 이 전략에는 한계점이 존재

- 둘을 같이 썼을 경우, 캐시된 데이터와 DB데이터가 일치하지 않을 수 있다는 점이다.
- 데이터의 일관성을 보장할 수 없음
- 캐시에 저장할 수 있는 공간이 비교적 작다

캐시를 적용시키기에 적절한 데이터

1. 자주 조회되는 데이터
1. 잘 변하지 않는 데이터
1. 실시간으로 정확하게 일치하지 않아도 되는 데이터

그래서 적절한 주기로 데이터를 동기화 시켜주어야 하는데 그때 활용하는 기능이 레디스의 ==🔴TTL(만료 기간 설정 기능)== 이다

#### 조회 성능 개선 방법

- sql 튜닝
- 캐싱 서버 활용

sql 튜닝을 제외한 나머지 방법은 추가적인 시스템을 구축 해야한다.
금전적, 시간적 비용이 추가적으로 발생

DB 성능 최적화 -> 옵티마이저를 활용하여 실행계획 확인

1. 인덱싱 (indexing) -> 데이터베이스에서 원하는 정보를 쉽고 빠르게 찾을 수 있음
1. 좌변을 연산하지 않을 것
데이터를 변형하지 않고 원본 형태를 유지하면서 필요한 데이터 찾기
1. 여러 OR 대신에 UNION 활용
1. 특정 조건을 만족하는 ROW, COLUMN 만 활용
1. 서브쿼리 활용
1. 분석함수 활용
1. 와일드카드는 문자열 끝에 사용 => 데이터베이스가 인덱스를 더 잘 활용
1. 계산값을 저장하고 활용

```java

get refresh:3
ttl refresh:3 

3번 ID를 가진 사용자의 refresh 정보를 확인

GET refresh:3: 저장된 값 확인  - 권장 구현이면 긴 해시 문자열이 나옵니다.
- JWT 원문(eyJ...)이 나온다면 해시 없이 원문을 저장 중인 상태입니다.

TTL refresh:3: 자동 만료까지 남은 시간(초)입니다.- -1이면 TTL이 설정되지 않은 것이므로 수정해야 합니다.
- -2이면 키가 이미 만료/삭제된 것입니다.
```

#### StringRedisTemplate

|   |   |
| --- | --- |
| Method | Object |
| `opsForValue()` | ValueOperations |
| opsForList() | ListOperations |
| opsForSet() | SetOperations |
| opsForZSet() | ZSetOperations |
| opsForHash() | HashOperations |
| opsForStream() | StreamOperations |
| opsForGeo() | GeoOperations |
| opsForHyperLogLog() | HyperLogLogOperations |
| opsForCluster() | ClusterOperations |

redis에서 특정 데이터를 조회 할 때 `keys`  보다는 `SCAN` 을 더 활용한다.

```javascript
SCAN 0 MATCH "itemList::*" COUNT 100

TYPE "itemList::장미:null:null:0:8"
TTL "itemList::장미:null:null:0:8"
GET "itemList::장미:null:null:0:8"
```
