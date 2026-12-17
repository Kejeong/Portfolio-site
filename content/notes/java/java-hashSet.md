---
title: HashSet
date: 2026-12-16
order:
series:
tags: []
summary: java에서 주로 사용하는 자료구조 모음
draft: false
---
### HashSet 정리 (equals / hashCode)

#### 1. 핵심 개념

| 용어  | 뜻                | 비교 방법    |
| --- | ---------------- | -------- |
| 동일성 | 같은 객체인가 (주소가 같다) | `==`     |
| 동등성 | 같은 값인가 (내용이 같다)  | `equals` |

`new Money(1000,"KRW")` 두 개는 **다른 객체지만 같은 값**이다. `equals`/`hashCode`를 재정의한다는 것은 "내용이 같으면 같은 것으로 취급한다"고 정의하는 일이다.

#### 2. 중복 판단 과정

```java
set.add(new Money(1000, "KRW"));
set.add(new Money(1000, "KRW"));   // 두 번째
```

1. `hashCode()`로 들어갈 칸(버킷)을 정한다.
2. **같은 칸 안에서만** `equals()`로 이미 있는지 비교한다.
3. `equals`가 `true`면 이미 있다고 판단해 **추가하지 않는다.** (`false`면 추가)

`HashSet`은 중복을 허용하지 않는다. size가 1이 되는 것은 중복을 허용해서가 아니라 **중복으로 판단해 거부한 결과**다.

#### 3. 경우별 결과

| `equals` | `hashCode` | 결과 |
|---|---|---|
| 기본 | 기본 | 값이 같아도 다른 객체, size 2 |
| 재정의 | **기본** | 다른 칸에 들어가 `equals`가 호출되지 않음, size 2 |
| 재정의 | 재정의 | 같은 칸 → `equals` 비교 → 중복 제거, size 1 |
| `false` | 같음 (해시 충돌) | 같은 칸이지만 `equals`가 `false`라 둘 다 저장 |

#### 4. 규칙

- `equals`가 `true`인 두 객체는 `hashCode`도 **반드시 같아야** 한다.
- 반대는 성립하지 않는다. (`hashCode`가 같아도 `equals`는 `false`일 수 있다.)
- `hashCode`는 `equals`에서 비교한 필드와 **같은 필드**로 만든다.

#### 5. 코드 패턴

```java
@Override
public boolean equals(Object o) {
    if (this == o) return true;                                // 자기 자신
    if (o == null || getClass() != o.getClass()) return false; // null, 다른 타입
    Money other = (Money) o;
    return this.amount == other.amount                         // 숫자는 ==
        && this.currency.equals(other.currency);               // 문자열은 equals
}

@Override
public int hashCode() {
    return Objects.hash(amount, currency);   // Objects (s 포함)
}
```

#### 6. 자주 하는 실수

- `other`와 `(Money) o`는 같은 객체다. 비교는 `this`(나)와 `other`(상대)로 한다.
- 문자열은 `==`가 아니라 `.equals()`로 비교한다. (`==`는 주소 비교)
- `Object.hash`가 아니라 `Objects.hash`.
- `equals`만 재정의하고 `hashCode`를 빼먹으면 `HashSet` 중복 제거와 `HashMap` 조회가 깨진다.

#### 7. 정리

> `HashSet`은 `hashCode`로 버킷을 찾고 `equals`로 동등성을 확인해 중복을 제거한다. `equals`만 재정의하면 값이 같은 객체가 서로 다른 버킷에 들어가 중복 제거가 깨진다. 그래서 `equals`를 재정의할 때는 `hashCode`도 같은 필드 기준으로 재정의해야 하며, `HashMap`의 key로 쓸 때도 마찬가지다.

#### 8. 이어지는 질문

- `HashMap`의 key로 가변 객체를 쓰면 안 되는 이유는? → key의 `hashCode`가 바뀌면 넣어 둔 칸에서 찾지 못한다.