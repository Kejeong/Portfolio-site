---
title: Java 핵심 정리
date: 2026-08-24
order: 1
tags:
  - Java
summary: 클래스, 인터페이스, 상속, 다형성, 캡슐화 등 Java 기본 개념 정리
source: notion
---
## Java 핵심 개념 정리

## 1. 객체지향과 메서드

|개념|설명|
|---|---|
|클래스|객체가 가질 필드와 메서드를 정의|
|객체|클래스를 바탕으로 생성한 인스턴스|
|인터페이스|구현체가 제공해야 할 동작 정의 (`implements`)|
|상속|`extends`로 상위 클래스 기능을 물려받고, 필요하면 재정의|
|다형성|상위 클래스/인터페이스 타입으로 여러 구현체를 다룸. 재정의된 인스턴스 메서드는 **실제 객체의 구현**이 실행됨|
|캡슐화|내부 상태를 숨기고 공개 메서드로만 조회·변경|

**오버로딩 vs 오버라이딩**

- **오버로딩**: 같은 이름, **매개변수 목록이 다른** 메서드. 반환 타입만 다르면 불가.
- **오버라이딩**: 상위 타입의 인스턴스 메서드 재정의. 부모 메서드 재정의·인터페이스 구현 시 `@Override` 사용.
- `static` 메서드는 오버라이딩이 아니라 **숨김(hiding)**이 적용됨.

## 2. `==`, `equals()`, `hashCode()`, `toString()`

|항목|핵심|
|---|---|
|`==`|기본형은 값 비교, 참조형은 같은 객체인지 비교|
|`equals()`|논리적 동등성 비교. 기본 `Object.equals()`는 동일성 비교, `String`은 내용 비교로 재정의됨|
|`hashCode()`|해시값 반환. `HashMap`/`HashSet`이 탐색에 사용|
|`toString()`|객체를 설명하는 문자열 반환|

String a = new String("hello");
String b = new String("hello");

System.out.println(a == b);      // false — 서로 다른 객체
System.out.println(a.equals(b)); // true  — 내용이 같음

**규칙**: `equals()`가 `true`인 두 객체는 **같은 `hashCode()`**를 가져야 한다. 반대로 해시값이 같아도 다른 객체일 수 있다(해시 충돌).

`HashSet`은 `hashCode`로 버킷을 찾고 `equals`로 동등성을 확인해 중복을 제거한다. `equals`만 재정의하면 값이 같은 객체가 다른 버킷에 들어가 중복 제거가 깨진다. `HashMap`의 key도 마찬가지이므로, **둘은 항상 같은 필드 기준으로 함께 재정의**한다.

## 3. `String`, `StringBuilder`, `StringBuffer`

|타입|특징|
|---|---|
|`String`|불변 객체|
|`StringBuilder`|변경 가능, 동기화 없음. 단일 스레드에서 문자열 반복 조립 시 사용|
|`StringBuffer`|변경 가능, 메서드 동기화로 스레드 안전|

`append()`는 변경 후 **같은 객체를 반환**하므로 메서드 체이닝이 가능하다.

String text = new StringBuilder()
        .append("hello")
        .append(" ")
        .append("world")
        .toString();

## 4. 컬렉션과 제네릭

|타입|특징|대표 구현체|
|---|---|---|
|`List`|순서 있음, 인덱스 접근, 중복 허용|`ArrayList`|
|`Set`|중복 불가, 순서는 구현체마다 다름|`HashSet`, `LinkedHashSet`, `TreeSet`|
|`Map`|키-값 쌍. **키는 중복 불가**, 값은 중복 가능|`HashMap`, `LinkedHashMap`, `TreeMap`|

- `Hash*`: 순회 순서 보장 안 됨
- `LinkedHash*`: 삽입 순서 유지
- `Tree*`: 정렬 기준대로 순회
- 같은 키에 `put()`하면 기존 값을 **덮어씀**

**제네릭**: `List<String>`, `Map<String, Integer>`처럼 타입을 지정하고 컴파일 시점에 검사한다. 기본형은 타입 인자로 못 쓰므로 `Integer` 같은 래퍼 타입을 사용한다.

> 원문의 "키는 중복될 수 있고"는 오타로 보여 "키는 중복 불가"로 바로잡았습니다.

## 5. 예외 처리

- **`try` / `catch`**: 예외가 날 수 있는 코드 실행 및 처리
- **`finally`**: 일반적으로 예외 여부와 무관하게 실행
- **`throw` / `throws`**: `throw`는 예외를 던지는 문장, `throws`는 메서드 선언부에 던질 수 있는 예외 명시
- **Checked 예외**: `IOException` 등. `catch` 또는 `throws` 필수
- **Unchecked 예외**: `NullPointerException`, `IllegalArgumentException` 등. 강제 없음
- **사용자 정의 예외**: `Exception` / `RuntimeException` 상속
- **`try-with-resources`**: `AutoCloseable` 자원을 블록 종료 시 자동 close

## 6. 람다와 Stream

- **람다**: `n -> n > 0`처럼 동작을 짧게 표현. **함수형 인터페이스**(추상 메서드 1개)에 사용.
- **Stream**: 데이터를 선택·변환·집계하는 API
    - 중간 연산: `filter()`, `map()`, `sorted()`
    - 종료 연산: `count()`, `collect()` (호출 시점에 실제 실행)

```java
long count = numbers.stream()
        .filter(n -> n > 0)
        .count();
```

- **Optional**: (원문에 내용 없음 → 보충 필요. 예: 값이 없을 수 있음을 표현하는 컨테이너, `orElse()`, `ifPresent()`, `map()`)

##  7. 날짜·시간 API

|타입|용도|
|---|---|
|`LocalDate`|날짜만|
|`LocalDateTime`|시간대 없는 날짜+시각|
|`Instant`|타임라인상의 한 시점|
|`ZonedDateTime`|시간대 포함 날짜+시각|
|`DateTimeFormatter`|날짜·시간 ↔ 문자열 변환|

## 8. HTTP와 JSON

**HTTP 메서드**

- `GET` 조회 / `POST` 제출·처리 요청 / `PUT` 생성 또는 대체 / `DELETE` 삭제

**상태 코드**

|코드|의미|
|---|---|
|200|성공|
|201|생성됨|
|400|잘못된 요청|
|401|유효한 인증 정보 필요|
|403|접근 거부|
|404|리소스 없음|

**JSON**: 구조화 데이터를 주고받는 텍스트 형식. 객체 `{}`, 배열 `[]`, 키와 문자열은 큰따옴표.  
예: `{"name":"Java","active":true}`

## 9==🟡. 동시성(멀티스레드)==

**스레드와 프로세스**

- 프로세스 = 실행 중인 프로그램
- 스레드 = 프로그램 안에서 실제로 코드를 실행하는 일꾼
- **Heap은 스레드끼리 공유, Stack은 스레드마다 따로**

```java
// Runnable + 람다 (권장)
Thread t1 = new Thread(() -> {
    System.out.println("작업 실행: " + Thread.currentThread().getName());
});
t1.start();   // 반드시 start()! run() 직접 호출은 새 스레드를 만들지 않음
```

**스레드 상태**: `NEW → RUNNABLE → (BLOCKED / WAITING / TIMED_WAITING) → RUNNABLE → TERMINATED`

|상태|의미|
|---|---|
|NEW|생성만 됨 (`start()` 전)|
|RUNNABLE|실행 중 또는 실행 대기|
|BLOCKED|락을 얻으려고 대기 (`synchronized`)|
|WAITING|다른 스레드를 무기한 대기 (`join()`, `wait()`)|
|TIMED_WAITING|시간 제한 대기 (`sleep(1000)`)|
|TERMINATED|종료|

---
**동시성 이슈**: 여러 스레드가 같은 Heap 데이터를 동시에 건드리면 발생

```java
class Counter {
    int count = 0;
    void increment() { count++; }   // 안전하지 않음!
}
```
`count++`은 **읽기 → +1 → 쓰기** 3단계다. 두 스레드가 동시에 0을 읽고 각각 1을 쓰면 2번 증가했는데 결과가 1인 **경쟁 상태(Race Condition)**가 된다.

**해결 도구** 
1. synchronized : 한 번에 한 스레드만 진입 (락)
2. volatile : 변수 값을 메인 메모리에서 읽고 쓰도록 보장
3. Atomic 클래스: 락 없이 안전하게 (CAS 방식)
4. 동시성 컬렉션 : ConcurrentHashMap, CopyOnWriteArrayList

---
데드락
서로가 가진 락을 기다리며 영원히 멈추는 상태
```
스레드 A: 락1 보유 → 락2 기다림
스레드 B: 락2 보유 → 락1 기다림   → 둘 다 영원히 대기
```
해결방안) 락을 항상 같은 순서로 획득, 락 범위 최소화

---
### ExecutorService (스레드 풀)
스레드를 매번 만들면 비용이 크기 때문에, 미리 만들어 둔 스레드를 재사용한다.
``` java
ExecutorService pool = Executors.newFixedThreadPool(4);

Future<Integer> f = pool.submit(() -> 1 + 2);   // 결과를 돌려받는 작업
System.out.println(f.get());                     // 3

pool.shutdown();   // 종료 안 하면 프로그램이 안 끝남
```
더 편한 비동기 조합은 CompletableFuture를 쓴다.

---
### Java21: 가상 스레드
가상 스레드는 JVM이 관리하는 가벼운 스레드라 많이 생성 가능
=> I/O 대기가 많은 서버에 특히 유리


### 10. 불변 객체와 설계 습관

- `final`, 불변 클래스, `record`
- SOLID 원칙 (SRP, OCP, LSP, ISP, DIP)