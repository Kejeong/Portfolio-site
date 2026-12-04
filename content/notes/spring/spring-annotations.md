---
title: "Spring 어노테이션 정리"
date: 2026-03-29
order: 2
tags: [Spring]
summary: "Entity, Lombok, 빌더 패턴부터 Spring Core(IoC·DI)와 Spring Boot 주요 어노테이션까지"
source: notion
---

#### @Entity 

 - **역할**: 해당 클래스가 JPA 엔티티임을 선언합니다
-  **기능**: 이 어노테이션이 붙은 클래스는 JPA가 관리하게 되며, DB의 테이블과 1:1로 매핑됩니다. 기본 생성자(Default Constructor)가 필수

연관관계 매핑

- **@ManyToOne**: 다대일 관계. (가장 많이 사용됨, 예: 여러 게시글은 하나의 게시판에 속함)
- **@OneToMany**: 일대다 관계. 보통 mappedBy 속성을 통해 연관관계의 주인을 설정
- **@OneToOne**: 일대일 관계.
- **@JoinColumn**: 외래키(FK)를 매핑할 때 사용하며, 매핑할 컬럼의 이름을 지정

#### 접근자 및 설정자 생성

**@Getter / @Setter**

- **기능**: 클래스의 모든 필드에 대해 getFieldName() 및 setFieldName() 메소드를 생성
- **엔티티에서의 활용**:
- @Getter는 필수적으로 사용
- **주의**: @Setter는 엔티티의 값이 어디서든 변경될 수 있어 데이터의 일관성을 해칠 수 있음.  @Setter 대신 **의미 있는 비즈니스 메소드**를 별도로 만드는 것을 권장합니다.

**생성자 관련**

**@NoArgsConstructor**

- **기능**: 파라미터가 없는 **기본 생성자**를 생성
- **엔티티에서의 활용**: JPA 스펙상 엔티티는 반드시 기본 생성자가 있어야함  보통 access = AccessLevel.PROTECTED 설정을 추가해, 외부에서 의미 없는 객체 생성을 막으면서 JPA가 객체를 생성할 수 있게함

**@AllArgsConstructor**

- **기능**: 모든 필드를 파라미터로 받는 생성자를 생성
- **엔티티에서의 활용**: 주로 @Builder와 함께 사용되어 객체 생성 시점에 모든 값을 채우기 위해 사용

**@RequiredArgsConstructor**

- **기능**: final이나 @NonNull이 붙은 필드만을 파라미터로 받는 생성자를 생성
- **활용**: 엔티티보다는 **Spring의 의존성 주입(DI)**을 받을 때 서비스나 컨트롤러 계층에서 매우 자주 사용

#### 객체메서드 및 빌드

**@Builder**

- **기능**: 빌더 패턴을 사용할 수 있게 
- **엔티티에서의 활용**: 생성자 파라미터가 많을 때, 어떤 필드에 어떤 값을 넣는지 명확히 알 수 있어 가독성과 유지보수성이 크게 향상됩니다.

빌더 패턴(Builder Pattern)**은 복잡한 객체를 생성할 때, 생성자에 매개변수가 많아질 경우 발생하는 가독성 저하와 실수 가능성을 해결하기 위해 사용하는 디자인 패턴입니다. 

Entity 생성시, 어떤 값으로 객체가 만들어 지는지 명확하고 안전하게 표현하기 위함

```java
@Entity
@NoArgsConstructor(access = AccessLevel.PROTECTED)
// JPA가 Entity를 DB에서 조회해 객체로 복원할 때 사용할 기본 생성자를 만들어준다
// protected로 두는 이유는 코드에서 의미 없는 빈 Entity 생성을 막기 위함
@Getter
public class Member {
    @Id @GeneratedValue
    private Long id;
    private String email;
    private String name;
    private Role role;

    @Builder(access = AccessLevel.PRIVATE)
    private Member(String email, String name, Role role) {
        this.email = email;
        this.name = name;
        this.role = role;
    }

    public static Member register(String email, String name) {
        // 중복/형식 등 도메인 규칙 검증 가능
        return Member.builder()
            .email(email)
            .name(name)
            .role(Role.USER)
            .build();
    }
}
```

#### 1. 왜 빌더 패턴을 쓰나요?

기존의 생성자 방식은 필드가 많아지면 다음과 같은 불편함이 생깁니다.

- **가독성 저하**: new Member(1L, "홍길동", "서울", "010-1234...", "A", 20, ...) 처럼 숫자가 나열되면 어떤 값이 어떤 필드인지 알기 어렵습니다.
- **실수 유발**: 같은 타입의 필드가 연속되면 순서를 바꿔 넣는 실수를 하기 쉽습니다.
- **유연성 부족**: 특정 필드만 골라서 생성하고 싶을 때마다 매번 새로운 생성자를 만들어야 합니다.

#### 2. @Builder 사용법 및 코드 예시 

```java
@Getter
@Builder
@AllArgsConstructor // 빌더는 모든 필드를 파라미터로 갖는 생성자를 필요로 합니다.
public class Member {
    private Long id;
    private String name;
    private String email;
    private int age;
}

```

```java
// 빌더 패턴을 이용한 객체 생성
Member member = Member.builder()
                .name("홍길동")
                .email("hong@test.com")
                .age(25)
                // id는 생략 가능 (필요한 것만 골라 넣기)
                .build();

```

#### Spring Core : IoC와 DI

- IoC: 객체 생성과 관리를 Spring 컨테이너가 담당
- DI: 필요한 객체를 직접 만들지 않고 주입받는 방식
- Bean: Spring이 관리하는 객체
  - @Component, @Service, @Repository, @Controller
- 생성자 주입
```javascript
@Service
public class UserService {

    private final UserRepository userRepository;

    public UserService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }
}
```

### Spring Boot

스프링 부트는 Spring 기반 서버를 빠르게 만들 수 있게 해주는 프레임워크

@SpringBootApplication 

`application.yml` , `application.properties`

#### REST 구성

| 목적 | HTTP 메서드 | 예시 |
| --- | --- | --- |
| 목록 조회 | `GET` | `/api/users` |
| 단건 조회 | `GET` | `/api/users/1` |
| 생성 | `POST` | `/api/users` |
| 전체 수정 | `PUT` | `/api/users/1` |
| 일부 수정 | `PATCH` | `/api/users/1` |
| 삭제 | `DELETE` | `/api/users/1` |

#### REST 특징

1. Client-Server구조 
  클라이언트와 서버로 분리되어야하며 서로 의존성이 없어야한다.

1. Stateless 무상태성
  상태 정보를 따로 저장하지 않으며, 이용자가 누구인지 혹은 어디서 접근하는지와 관계 없이 결과가 무조건 동일해야한다. 따라서 REST API는 필연적으로 오픈될 수 밖에 없다.

  = Client의 context를 Server에 저장하지 않음, Server는 모든 요청을 완전히 별개의 요청으로 처리

1. Cache(캐시 처리기능)
  HTTP를 비롯한 네트워크 프로토콜에서 제공하는 캐싱 기능을 적용할 수 있어야 한다.

  = 대량의 요청을 효율적으로 처리 가능

1. Uniform Interface (인터페이스 일관성)
  데이터가 표준 형식으로 전송될 수 있도록 구성 요소 간 통합 인터페이스를 사용한다. REST API 태반이 HTTP를 사용하기 때문에 HTTP 표준인 URL과 응답코드, Request-Response Method 등을 사용한다.

1. Layerd System(계층구조)
  API는 REST 조건을 만족하면 필연적으로 오픈될 수 밖에 없기 때문에, 요청된 정보를 검색하는데 있어 계층 구조로 분리되어야 한다.

1. Self-descriptiveness(자체표현)
  API를 통해 전송되는 내용은 *별도 문서 없이 쉽게 이해할 수 있도록* 자체 표현 구조를 지녀야 한다. 마찬가지로 웹 표준인 JSON과 XML이 주로 사용된다.

프로필 분리 : local, dev, prod

의존성관리: Gradle, Maven

자동 설정(Auto Configuration)

환경 변수와 설정값 관리

#### Spring boot 패키지 구조

Controller

- Client와 Service의 중간자 역할!
- Client에서 보낸 요청 URL에 따라 적절한 응답을 한다.
- 이 때, Client(View)에서 Request Body에 담긴 데이터(DTO)를 Service에 넘겨주고, Service에서 처리하고 Response Body에 담겨 반환된 데이터(DTO)를 돌려주는 역할을 한다.

Service

- Business Logic을 통한 데이터 가공자 역할!
- Client의 요청(request)에 대해 어떤 처리를 할지 결정하는 부분이다.
  - 한마디로 요청들어온 부분을 개발자가 어떻게 변환하여(가공하여) 다시 사용자에게 전달할지 결정하는 부분이다.

DAO(Repository)

- 실제 DB에 접근하기 위한 객체!
- 실제로 DB에 접근하여 데이터를 CRUD 하는 객체이다.
- Service와 DB를 연결해주는 역할을 하고 있으며, 인터페이스와 이에 대한 구현체를 만들어서 구현체에 CRUD관련 기능을 구현하고, 이를 DI(Dependency Injection) 해주는 방식으로 사용된다.
  - DI/IOC는 Spring Boot의 정체성이므로 반드시 따로 공부 필수.

Entity

- DB 테이블에 대응하는 하나의 클래스!
- 실제 DB의 테이블과 매칭될 핵심 클래스이다.
- 최대한 외부에서 Entity 클래스의 Setter method를 사용하지 않도록 해당 클래스 안에서 필요한 logic을 구현해야한다. 이 때, Constructor(생성자) 또는 Builder를 사용한다.

DTO

- 데이터 교환을 도와주는 우편물 상자 역할!
- DTO는 계층간 데이터 교환을 도와주는 객체이다.
- 세부적인 로직을 갖고 있지 않은 순수한 데이터 객체라고 생각하면 된다. 오직 Getter/Setter method만 가지고 있으며, 계층간 데이터 교환시 사용한다.

#### REST API와 Controller

HTTP 메서드 : `GET`, `POST` , `PUT` , `PATCH` , `DELETE` 

상태코드 : 200, 201, 204, 400, 401, 403, 404, 409, 500

@RequestBody

@PathVariable 

@RequestParam

```javascript
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService userService;

    @PostMapping
    public ResponseEntity<UserResponse> create(
            @Valid @RequestBody CreateUserRequest request
    ) {
        UserResponse response = userService.createUser(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }

    @GetMapping("/{userId}")
    public ResponseEntity<UserResponse> getUser(
            @PathVariable Long userId
    ) {
        return ResponseEntity.ok(userService.getUser(userId));
    }

    @PatchMapping("/{userId}")
    public ResponseEntity<UserResponse> updateUser(
            @PathVariable Long userId,
            @Valid @RequestBody UpdateUserRequest request
    ) {
        return ResponseEntity.ok(userService.updateUser(userId, request));
    }

    @DeleteMapping("/{userId}")
    public ResponseEntity<Void> deleteUser(
            @PathVariable Long userId
    ) {
        userService.deleteUser(userId);
        return ResponseEntity.noContent().build();
    }
}
```

#### DTO와 계층형 구조

```javascript
Controller -> Service -> Repository -> Database
```

Controller : 요청 및 응답처리
Service : 비즈니스 로직, 트랜잭션
Repository : DB 접근
DTO : API 요청, 응답용 객체
Entity : DB 테이블과 연결되는 객체

#### JPA / Hibernate

- Entity와 `@Id`, `@GeneratedValue`
- 연관관계: `@ManyToOne`, `@OneToMany`, `@OneToOne`
- 연관관계의 주인
- 지연 로딩(LAZY), 즉시 로딩(EAGER)
- 영속성 컨텍스트
- 변경 감지(Dirty Checking)
- `cascade`, `orphanRemoval`
- JPQL, QueryDSL
- 페이징
- N+1 문제와 Fetch Join

실무에서 연관관계는 우선 LAZY를 두고, 조회 성능이 필요할 때 Fetch Join이나 DTO 조회로 최적화

- ddl-auto
  - Hibernate가 Entity 클래스를 보고 DB테이블을 어떻게 생성, 검증, 변경할지 정하는 설정
| 값 | 동작 | 주 사용처 |
| --- | --- | --- |
| `none` | DB에 아무 작업도 하지 않음 | 운영, 직접 스키마 관리 |
| `validate` | Entity와 테이블 구조가 맞는지만 검사. 불일치하면 실행 실패 | 운영 전 검증 |
| `update` | 누락된 테이블·컬럼을 생성하거나 갱신 시도 | 개인 개발 단계 |
| `create` | 시작할 때 기존 테이블을 지우고 새로 생성 | 테스트·초기 실험 |
| `create-drop` | 시작 시 생성하고 앱 종료 시 테이블 삭제 | 일회성 테스트 |


#### Validation과 예외처리

잘못된 요청은 명확하고 일관된 형식으로 반환해야 한다.

- `@Valid`
- `@NotBlank`, `@Email`, `@Size`, `@Positive`
- `@RestControllerAdvice`
- `@ExceptionHandler`
- 비즈니스 예외 설계

#### Swagger

⇒ Spring Boot용 OpenAPI 라이브러리인 Springdoc으로 추가

1. Gradle 의존성 추가: `build.gradle`에 아래를 넣었습니다.

```
implementation 'org.springdoc:springdoc-openapi-starter-webmvc-ui:2.9.0'
```

이 라이브러리가 실행 중인 Controller를 분석해서 OpenAPI 문서와 Swagger UI를 자동 생성합니다.

1. Security에서 문서 경로 공개: `SecurityConfig.java`에 아래 경로를 인증 없이 접근 가능하게 했습니다.

```
.requestMatchers(
    "/swagger-ui/**",
    "/swagger-ui.html",
    "/v3/api-docs/**"
).permitAll()
```

이 설정이 없으면 Spring Security가 Swagger 페이지도 `401` 또는 `403`으로 막습니다.

1. 문서 기본 정보 설정: `OpenApiConfig.java`에서 제목, 설명, 버전을 넣었습니다.

```
@Bean
public OpenAPI dayPickOpenApi() {
    return new OpenAPI()
        .info(new Info()
            .title("DayPick API")
            .description("원데이클래스 회차 기반 예약 서비스 API")
            .version("v1"));
}
```

1. API 설명 추가: `AuthController.java`에 `@Tag`, `@Operation`을 붙여 Swagger 화면에서 `Auth` 그룹과 “회원가입” 설명이 보이게 했습니다.

```
@Tag(name = "Auth", description = "회원 인증 API")
@Operation(summary = "회원가입", description = "일반 사용자 계정을 생성합니다.")
```

이후 서버를 실행하면 Springdoc이 자동으로 아래 주소를 제공합니다.

- UI: `http://127.0.0.1:8080/swagger-ui/index.html`
- OpenAPI JSON: `http://127.0.0.1:8080/v3/api-docs`

각 Controller에 `@Operation` 같은 설명을 계속 추가하면 Swagger 문서도 함께 좋아집니다.

#### MSA 아키텍처

마이크로서비스 아키텍처(MSA)는 작고 독립적인 서비스들의 집합으로 구성된 애플리케이션의 구조이다.

모놀리식 아키텍처는 하나의 프로젝트에 모든 기능을 함께 포함한다. 코드 베이스와 기능의 복잡도가 커질때 개발 및 배포에 복잡성이 증가한다. 

MSA는 여러 개의 작은 서비스로 구성되어 각 서비스가 독립적으로 개발되고 배포되는 구조이다. → 확장성, 유지관리 용이
