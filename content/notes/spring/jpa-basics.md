---
title: "JPA 정리"
date: 2026-09-01
order: 3
tags: [JPA]
summary: "JPA 기본 개념과 EntityManager의 역할"
source: notion
---

#### JPA 기본

회원 한 명은 주문을 여러 개 할 수 있고, 주문 하나는 회원 한 명에게 속합니다.
Member 1명  ────  Order 여러 개
DB에서는 보통 ORDER 테이블에 회원의 ID를 외래키로 둡니다.
MEMBER
+----+-------+
| id | name  |
+----+-------+
| 1  | kim   |
+----+-------+

ORDERS
+----+-----------+----------+
| id | member_id | status   |
+----+-----------+----------+
| 10 | 1         | ORDERED  |
+----+-----------+----------+
즉, ORDERS.member_id가 관계의 핵심입니다.

1. 엔티티로 관계 표현하기

Order가 외래키(member_id)를 갖고 있으므로, 보통 Order 쪽이 관계를 관리합니다.

```java
@Entity
public class Order {

@Id
@GeneratedValue
private Long id;

@ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "member_id")
private Member member;

private String status;

public void changeMember(Member member) {
    this.member = member;
}
}
```

```java
@Entity
public class Member {

@Id
@GeneratedValue
private Long id;

private String name;

@OneToMany(mappedBy = "member")
private List<Order> orders = new ArrayList<>();

public void addOrder(Order order) {
    orders.add(order);
    order.changeMember(this);
}
}

여기서 아주 중요한 부분은 이것입니다.

@JoinColumn(name = "member_id")
private Member member;

Order가 member_id 외래키를 직접 관리하므로 연관관계의 주인입니다.
반대로 Member의 아래 코드는 읽기용입니다.

@OneToMany(mappedBy = "member")
private List<Order> orders;
mappedBy = "member"는 “관계 관리는 Order.member가 담당한다”는 뜻입니다.
```

2. 왜 양쪽에 모두 값을 넣어야 할까?

- 아래처럼 회원의 주문 목록에만 추가하면, 자바 객체상으로는 주문이 추가된 것처럼 보입니다.
`member.getOrders().add(order);`
하지만 외래키를 관리하는 주인은 Order.member입니다. 그래서 DB의 member_id가 저장되지 않을 수 있습니다.
반대로 아래만 해도 DB 외래키 저장은 됩니다.
`order.changeMember(member);`
다만 메모리 속 member.getOrders()에는 주문이 없는 상태가 되어 객체 상태가 어긋납니다.
그래서 편의 메서드로 항상 양쪽을 함께 맞춥니다.
`member.addOrder(order);`
이 한 줄을 호출하면 내부적으로 다음 두 상태가 모두 맞습니다.
`member.getOrders().add(order); // 객체 컬렉션`
`order.changeMember(member);    // DB 외래키 담당`

3\.@ManyToOne이 왜 더 중요한가?

실무에서는 대부분 “다대일”을 중심으로 설계합니다.

```java
@ManyToOne(fetch = FetchType.LAZY)
@JoinColumn(name = "member_id")
private Member member;  
```

이유는 DB 외래키가 “많은 쪽(Order)”에 있기 때문입니다.

- 회원 1명 : 주문 여러 개 → Member ↔ Order
- 주문 1개 : 주문상품 여러 개 → Order ↔ OrderItem
- 주문상품 여러 개 : 상품 1개 → OrderItem ↔ Item

⠀보통 외래키는 항상 “여러 개가 될 수 있는 쪽” 테이블에 둡니다.

4. LAZY는 기본 습관으로 두기

- 연관 엔티티는 웬만하면 LAZY로 명시하는 습관이 좋습니다.
@ManyToOne(fetch = FetchType.LAZY)
private Member member;
주문만 조회할 때 회원 정보까지 항상 바로 가져올 필요는 없기 때문입니다.
Order order = em.find(Order.class, 10L);
- // 이 시점에는 Member를 바로 조회하지 않을 수 있음
String name = order.getMember().getName();
// 실제로 회원 정보가 필요해진 이때 조회
처음에는 “필요할 때만 조회한다” 정도로 이해하면 충분합니다.

5. 주문과 주문상품에는 Cascade를 자주 사용

OrderItem은 보통 주문 없이 단독으로 존재할 이유가 없습니다.

```java
@Entity
public class Order {
@OneToMany(mappedBy = "order",
           cascade = CascadeType.ALL,
           orphanRemoval = true)
private List<OrderItem> orderItems = new ArrayList<>();
}
```

- cascade = ALL: 주문을 저장하면 주문상품도 함께 저장
- orphanRemoval = true: 주문에서 제외된 주문상품은 DB에서도 삭제

⠀order.getOrderItems().remove(orderItem);
위 코드로 컬렉션에서 빠진 orderItem은 DB에서도 삭제됩니다.
단, 이것은 자식이 부모에게 **완전히 소속**될 때만 사용해야 합니다. Member와 Order처럼 각자 독립적 의미가 있는 관계에는 조심해서 적용합니다.

6. 초반에 꼭 피할 것

- @OneToMany만으로 관계를 만들려 하지 않기
- 연관관계의 주인이 아닌 쪽만 수정하기
- 모든 관계를 EAGER로 설정하기
- 엔티티에 Lombok @Data 사용하기
→ 양방향 관계에서 toString() 무한 호출 등이 생길 수 있습니다.
- API 응답으로 엔티티를 그대로 반환하기
→ 나중에는 DTO로 변환하는 방식을 배우는 것이 좋습니다.

⠀처음에는 아래만 확실히 기억하면 됩니다.

1. DB 외래키를 가진 쪽이 연관관계의 주인이다.
2. 보통 @ManyToOne 쪽이 주인이다.
3. 양방향이면 편의 메서드로 양쪽 객체를 함께 수정한다.
4. 연관관계는 기본적으로 LAZY를 사용한다.
5. Cascade / orphanRemoval은 부모·자식 생명주기가 완전히 같을 때만 쓴다.

#### Entity Manager 란 ? 

`EntityManager`는 JPA의 핵심 인터페이스로, **영속성 컨텍스트(Persistence Context)를 관리하는 주체**야. Spring Data JPA를 쓰든 순수 JPA를 쓰든, 내부적으론 결국 이 EntityManager가 모든 걸 처리해.

**주요 역할:**

- **영속성 컨텍스트 관리**: 엔티티를 1차 캐시에 저장하고, 비영속/영속/준영속/삭제 상태를 관리
- **CRUD 수행**: `persist()`, `find()`, `remove()`, `merge()` 등
- **변경 감지(Dirty Checking)**: 트랜잭션 커밋 시점에 스냅샷과 비교해서 변경된 필드를 자동으로 UPDATE 쿼리로 flush
- **쓰기 지연(Write-behind)**: SQL을 즉시 날리지 않고 모아뒀다가 flush 시점에 한번에 처리
- **1차 캐시**: 같은 트랜잭션 내에서 같은 PK로 조회하면 DB 재조회 없이 캐시에서 반환
