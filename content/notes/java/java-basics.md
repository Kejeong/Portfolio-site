---
title: Java 핵심 정리
date: 2026-08-24
order: 1
tags:
  - Java
summary: 클래스, 인터페이스, 상속, 다형성, 캡슐화 등 Java 기본 개념 정리
source: notion
---
## 1. 객체지향과 메서드

- **클래스(Class)** — 객체가 가질 필드와 메서드를 정의한다.
- **객체(Object)** — 클래스를 바탕으로 생성한 인스턴스다.
- **인터페이스(Interface)** — 구현체가 제공해야 할 동작을 정의한다. 클래스는 `implements`로 인터페이스를 구현한다.
- **상속(Inheritance)** — `extends`로 상위 클래스의 기능을 물려받는다. 하위 클래스는 필요한 메서드를 재정의할 수 있다.
- **다형성(Polymorphism)** — 상위 클래스나 인터페이스 타입으로 여러 구현체를 다룬다. 재정의된 인스턴스 메서드는 실제 객체의 구현이 실행된다.
- **캡슐화(Encapsulation)** — 내부 상태를 숨기고, 공개 메서드를 통해 상태를 조회하거나 변경하도록 한다.

**오버로딩**은 같은 이름의 메서드를 매개변수 목록을 다르게 해서 선언하는 것이다. 반환 타입만 바꿔서는 오버로딩할 수 없다.

**오버라이딩**은 상위 타입에 선언된 인스턴스 메서드를 재정의하는 것이다. `@Override`는 부모 클래스의 메서드를 재정의할 때와 인터페이스의 메서드를 구현할 때 사용한다. `static` 메서드에는 오버라이딩 대신 **숨김(hiding)**이 적용된다.

## 2. `==`, `equals()`, `hashCode()`, `toString()`

|항목|핵심 개념|
|---|---|
|`==`|기본형은 값을 비교하고, 참조형은 같은 객체를 가리키는지 비교한다.|
|`equals()`|객체가 논리적으로 같은지 비교한다. 기본 `Object.equals()`는 객체의 동일성을 비교하며, `String`은 문자열 내용을 비교하도록 재정의한다.|
|`hashCode()`|객체의 해시값을 반환한다. `HashMap`과 `HashSet`이 키나 원소를 찾는 데 사용한다.|
|`toString()`|객체를 설명하는 문자열을 반환한다.|

```
String a = new String("hello");
String b = new String("hello");

System.out.println(a == b);      // false — 서로 다른 객체
System.out.println(a.equals(b)); // true — 문자열 내용이 같음
```

값을 기준으로 `equals()`를 재정의한다면 `hashCode()`도 같은 기준으로 재정의한다. **`equals()`가 `true`인 두 객체는 같은 해시값을 가져야 한다.** 서로 다른 객체가 같은 해시값을 갖는 경우도 있으며, 이를 해시 충돌이라고 한다.

## 3. `String`, `StringBuilder`, `StringBuffer`

- **`String`** — 한 번 생성하면 내용을 바꿀 수 없는 불변 객체다.
- **`StringBuilder`** — 내용을 변경할 수 있다. 메서드 호출을 동기화하지 않으며, 한 스레드에서 문자열을 반복해서 조립할 때 주로 사용한다.
- **`StringBuffer`** — 내용을 변경할 수 있고, 스레드 안전을 위해 필요한 메서드 호출을 동기화한다.

`StringBuilder`와 `StringBuffer`의 `append()`는 내용을 바꾼 뒤 **같은 객체**를 반환한다. 반환된 객체에 다음 메서드를 이어서 호출하는 방식이 **메서드 체이닝**이다.

```
String text = new StringBuilder()
        .append("hello")
        .append(" ")
        .append("world")
        .toString();
```

## 4. 컬렉션과 제네릭

| 타입     | 특징                                      | 대표 구현체                                |
| ------ | --------------------------------------- | ------------------------------------- |
| `List` | 순서가 있고, 인덱스로 접근하며, 중복을 허용한다.            | `ArrayList`                           |
| `Set`  | 중복 원소를 허용하지 않는다. 순서 보장 여부는 구현체마다 다르다.   | `HashSet`, `LinkedHashSet`, `TreeSet` |
| `Map`  | 키와 값을 묶어 저장한다. 키는 중복될 수 있고 값은 중복될 수 있다. | `HashMap`, `LinkedHashMap`, `TreeMap` |

`HashMap`과 `HashSet`은 순회 순서를 보장하지 않는다. `LinkedHashMap`과 `LinkedHashSet`은 기본적으로 삽입 순서를 유지하고, `TreeMap`과 `TreeSet`은 정렬 기준에 따라 순회한다. **`Map`의 키는 중복될 수 없으며, 같은 키에 `put()`을 호출하면 기존 값을 바꾼다.**

**제네릭**은 `List<String>`이나 `Map<String, Integer>`처럼 사용할 타입을 지정하는 기능이다. 컴파일 시점에 타입을 검사하며, `int` 같은 기본형을 타입 인자로 전달할 때는 `Integer` 같은 래퍼 타입을 사용한다.

## 5. 예외 처리

- **`try` / `catch`** — 예외가 발생할 수 있는 코드를 실행하고 발생한 예외를 처리한다.
- **`finally`** — 일반적으로 예외 발생 여부와 관계없이 실행한다.
- **`throw` / `throws`** — `throw`는 예외를 던지는 문장이고, `throws`는 메서드 선언부에 전달할 수 있는 예외를 명시한다.
- **Checked 예외** — `IOException`처럼 컴파일러가 처리를 확인한다. `catch`로 처리하거나 `throws`로 선언한다.
- **Unchecked 예외** — `NullPointerException`, `IllegalArgumentException` 등이다. 컴파일러가 처리나 선언을 강제하지 않는다.
- **사용자 정의 예외** — `Exception`이나 `RuntimeException` 등을 상속해 필요한 예외 타입을 만든다.
- **`try-with-resources`** — 파일이나 스트림처럼 닫아야 하는 `AutoCloseable` 자원을 블록 종료 시 자동으로 닫는다.

## 6. 람다와 Stream

**람다**는 `n -> n > 0`처럼 전달할 동작을 짧게 표현하는 문법이다. 추상 메서드가 하나인 **함수형 인터페이스**에 사용할 수 있다.

**Stream**은 데이터를 선택·변환·집계하는 API다. `filter()`는 조건에 맞는 원소를 고르고, `map()`은 원소를 변환하며, `sorted()`는 정렬한다. 이런 중간 연산은 `count()`나 `collect()` 같은 종료 연산이 호출될 때 실행된다.

```
long count = numbers.stream()
        .filter(n -> n > 0)
        .count();
```

## 7. 날짜, 시간 API

|타입|용도|
|---|---|
|`LocalDate`|날짜만 표현한다.|
|`LocalDateTime`|시간대 정보 없이 날짜와 시각을 표현한다.|
|`Instant`|타임라인상의 한 시점을 표현한다.|
|`ZonedDateTime`|시간대와 함께 날짜와 시각을 표현한다.|
|`DateTimeFormatter`|날짜·시간을 문자열로 출력하거나 문자열을 날짜·시간으로 해석한다.|

## 8. HTTP와 JSON

- **HTTP**는 클라이언트와 서버가 요청·응답을 주고받는 프로토콜이다. `GET`은 조회, `POST`는 데이터 제출이나 처리 요청, `PUT`은 리소스의 생성 또는 대체, `DELETE`는 삭제 요청에 사용한다.
- **상태 코드**는 응답 결과를 나타낸다. `200`은 성공, `201`은 생성, `400`은 잘못된 요청, `401`은 유효한 인증 정보가 필요한 경우, `403`은 접근 거부, `404`는 리소스를 찾을 수 없는 경우를 뜻한다.
- **JSON**은 구조화된 데이터를 주고받기 위한 텍스트 형식이다. 객체는 `{}`, 배열은 `[]`로 표현하고, 객체의 키와 문자열에는 큰따옴표를 사용한다. 예시는 `{"name":"Java","active":true}`다.