---
title: SOLID 원칙
date: 2026-12-17
category: BackEnd
tags: []
cover:
summary:
draft: false
---
## SOLID

객체지향 설계에서 **유지보수하기 쉬운 코드**를 만들기 위한 5가지 원칙의 앞 글자를 모은 이름

| 약자    | 원칙                | 한 줄 요약                                  |
| ----- | ----------------- | --------------------------------------- |
| **S** | 단일 책임 원칙 (SRP)    | 클래스는 **변경 이유가 하나**여야 한다                 |
| **O** | 개방-폐쇄 원칙 (OCP)    | 확장에는 열려 있고, 수정에는 닫혀 있어야 한다              |
| **L** | 리스코프 치환 원칙 (LSP)  | 자식 클래스는 부모 자리에 넣어도 **문제없이 동작**해야 한다     |
| **I** | 인터페이스 분리 원칙 (ISP) | 쓰지 않는 메서드에 의존하게 하지 말고 **인터페이스를 작게** 나눈다 |
| **D** | 의존성 역전 원칙 (DIP)   | 구체 클래스가 아니라 **추상(인터페이스)에 의존**한다         |

### 하나씩 쉽게

#### S, 단일 책임 (SRP)

한 클래스가 여러 일을 하면, 그중 하나만 바뀌어도 그 클래스를 고쳐야 합니다.

```java
// 나쁜 예: 주문 + 이메일 발송 + 저장을 한 클래스가 함
class OrderService { void order(); void sendEmail(); void saveToDb(); }
// 좋은 예: 역할별로 분리
OrderService, EmailSender, OrderRepository
```

Spring의 Controller → Service → Repository 계층 분리가 SRP의 대표적인 모습이다.

#### O, 개방-폐쇄 (OCP) **

`BankTransferPayment`를 추가하면서 `PaymentService`는 수정하지 않았습니다. 새 기능은 **추가**로, 기존 코드는 **그대로**.

반대로 위반하는 코드는 이런 모양입니다.

```java
if (type.equals("CARD")) { ... }
else if (type.equals("POINT")) { ... }
else if (type.equals("BANK")) { ... }   // 결제 수단이 늘 때마다 이 메서드를 수정해야 함
```

#### L, 리스코프 치환 (LSP)

부모 타입을 쓰는 곳에 자식 객체를 넣어도 **기대한 대로** 동작해야 합니다.

```
class Bird { void fly() {} }class Penguin extends Bird { void fly() { throw new UnsupportedOperationException(); } }  // 위반
```

`Bird`를 받는 코드에 `Penguin`이 들어오면 `fly()`에서 터집니다. 상속 관계가 **“is-a”** 로 올바른지 점검하라는 원칙입니다.

#### I, 인터페이스 분리 (ISP)

```
// 나쁜 예: 큰 인터페이스interface Worker { void work(); void eat(); }   // 로봇은 eat()을 구현할 수 없음
// 좋은 예: 분리interface Workable { void work(); }interface Eatable { void eat(); }
```

`PaymentMethod`가 `pay()` 하나만 가진 것도 작게 유지한 예입니다.

#### D, 의존성 역전 (DIP) **(이미 해 봄)**

```
// 구체 클래스에 의존 (나쁨)private CardPayment payment = new CardPayment();
// 추상에 의존 (좋음)private final PaymentMethod paymentMethod;
```
