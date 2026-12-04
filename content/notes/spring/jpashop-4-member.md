---
title: "Spring Boot + JPA 실전 4: 회원 도메인 개발"
date: 2026-09-02
order: 13
series: Spring Boot + JPA 실전 (김영한)
tags: [Spring, JPA]
summary: "회원 리포지토리·서비스 개발과 테스트"
source: notion
---

- 회원 리포지토리 개발
- 회원 서비스 개발
- 회원 기능 테스트

구현 기능

- 회원 등록
- 회원 목록 조회

순서

- 회원 엔티티 코드 다시 보기
- 회원 리포지토리 개발
- 회원 서비스 개발
- 회원 기능 테스트

### 회원 리포지토리 개발

회원 리포지토리 코드

```java
package jpabook.jpashop.repository;
import jpabook.jpashop.domain.Member;
import org.springframework.stereotype.Repository;
import jakarta.persistence.EntityManager;
import javax.persistence.PersistenceContext;
import java.util.List;
@Repository
public class MemberRepository {
    @PersistenceContext
    private EntityManager em;
    public void save(Member member) {
        em.persist(member);
    }
    public Member findOne(Long id) {
        return em.find(Member.class, id);
    }
    public List<Member> findAll() {
        return em.createQuery("select m from Member m", Member.class)
            .getResultList();
    }
    public List<Member> findByName(String name) {
        return em.createQuery("select m from Member m where m.name = :name", Member.class)
            .setParameter("name", name)
            .getResultList();
    }
}
```

기술 설명

- @Repository : 스프링 빈으로 등록, JPA 예외를 스프링 기반 예외로 예외 변환
- @PersistenceContext: 엔티티 메니저(EntityManager) 주입
- @PersistenceUnit: 엔티티 메니터 팩토리(EntityManagerFactory) 주입

기능 설명

- save()
- findOne()
- findAll()
- findByName()

### 회원 서비스 개발

회원 서비스 코드

```java
package jpabook.jpashop.service;
import jpabook.jpashop.domain.Member;
import jpabook.jpashop.repository.MemberRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
@Service
@Transactional(readOnly = true)
public class MemberService {
    @Autowired
    MemberRepository memberRepository;
    /**
        * 회워ᄂ가이ᄇ
        */
    @Transactional //벼ᄂ겨ᄋ
    public Long join(Member member) {
            validateDuplicateMember(member); //주ᄋ보ᄀ 회워ᄂ 거ᄆ즈ᄋ
            memberRepository.save(member);
            return member.getId();
    }
    private void validateDuplicateMember(Member member) {
            List<Member> findMembers =
memberRepository.findByName(member.getName());
            if (!findMembers.isEmpty()) {
                throw new IllegalStateException("이미 조ᄂ재하느ᄂ 회워ᄂ이ᄇ니다.");
            }
    }
    /**
        * 저ᄂ체 회워ᄂ 조회
        */
    public List<Member> findMembers() {
            return memberRepository.findAll();
    }
    public Member findOne(Long memberId) {
            return memberRepository.findOne(memberId);
    }
}
```

### 기술 설명

- @Service
- @Transactional : 트랜잭션, 영속성 컨텍스트
○ readOnly=true: 데이터의 변경이 없는 읽기 전용 메서드에 사용, 영속성 컨텍스트를 플러시 하지 않으 므로 약간의 성능 향상(읽기 전용에는 다 적용)
  - 데이터베이스 드라이버가 지원하면 DB에서 성능 향상
- @Autowired
  - 생성자 Injection 많이 사용, 생성자가 하나면 생략 가능

기능 설명

- join()
- findMembers()
- findOne()

참고: 실무에서는 검증 로직이 있어도 멀티 쓰레드 상황을 고려해서 회원 테이블의 회원명 컬럼에 유니크 제약 조 건을 추가하는 것이 안전하다.

참고: 스프링 필드 주입 대신에 생성자 주입을 사용하자.

필드 주입

```java
public class MemberService {
    @Autowired
    MemberRepository memberRepository;
    ⋯
}
```

생성자 주입

```java
public class MemberService {
    private final MemberRepository memberRepository;
    public MemberService(MemberRepository memberRepository) {
        this.memberRepository = memberRepository;
    }
    ...
}
```

- 생성자 주입 방식을 권장
- 변경 불가능한 안전한 객체 생성 가능
- 생성자가 하나면, @Autowired 를 생략할 수 있다.
- final 키워드를 추가하면 컴파일 시점에 memberRepository 를 설정하지 않는 오류를 체크할 수 있다.(보통기본 생성자를 추가할 때 발견)

lombok

```java
@RequiredArgsConstructor
public class MemberService {
    private final MemberRepository memberRepository;
    ⋯
}
```

참고: 스프링 데이터 JPA를 사용하면 EntityManager 도 주입 가능

```java
@Repository
@RequiredArgsConstructor
public class MemberRepository {
    private final EntityManager em;
    ...
}
```

MemberService 최종코드

```java
@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class MemberService {
    private final MemberRepository memberRepository;
    /* 회원가입 */
    @Transactional // 변경
    public Long join(Member member) {
            validateDuplicateMember(member); //주ᄋ보ᄀ 회워ᄂ 거ᄆ즈ᄋ
            memberRepository.save(member);
            return member.getId();
    }
    private void validateDuplicateMember(Member member) {
            List<Member> findMembers =
memberRepository.findByName(member.getName());
            if (!findMembers.isEmpty()) {
                throw new IllegalStateException("이미 조ᄂ재하느ᄂ 회워ᄂ이ᄇ니다.");
            }
    }
    /**
     * 전체회원 조회
    */
    public List<Member> findMembers() {
            return memberRepository.findAll();
    }
    public Member findOne(Long memberId) {
            return memberRepository.findOne(memberId);
    }
}
```

### 회원 기능 테스트

테스트 요구사항

- 회원가입을 성공해야 한다.
- 회원가입 할 때 같은 이름이 있으면 예외가 발생해야 한다.

회원가입 테스트 코드

```java
package jpabook.jpashop.service;
import jpabook.jpashop.domain.Member;
```

```java
import jpabook.jpashop.repository.MemberRepository;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.transaction.annotation.Transactional;
import static org.junit.jupiter.api.Assertions.*;
@SpringBootTest
@Transactional
public class MemberServiceTest {
    @Autowired MemberService memberService;
    @Autowired MemberRepository memberRepository;
    @Test
    public void 회원가입() throws Exception {
        //Given
        Member member = new Member();
        member.setName("kim");
        //When
        Long saveId = memberService.join(member);
        //Then
        assertEquals(member, memberRepository.findOne(saveId));
    }
    @Test
    public void 중복회원예외 () throws Exception {
        //Given
        Member member1 = new Member();
        member1.setName("kim");
        Member member2 = new Member();
        member2.setName("kim");
        //When
        memberService.join(member1);
        //Then
        //IllegalStateException 예외가 바ᄅ새ᄋ하지 않으며ᄂ 테스트 시ᄅ패
        assertThrows(IllegalStateException.class, () -> memberService.join(member2));
    }
}
```

### ［주의！영상과 다른 점］－JUnit 버전

강의 영상은 JUnit4를 사용하고，스프링 부트 3．x 부터는 JUnit5를 사용한다．따라서 사용하는 패키지가 다르다．

。 영상 화면：org．junit．Test 클래스 사용（JUnit4）
－수정 내역
－org．junit．jupiter．api．Test 클래스 사용（JUnit5）
－import static org．junit．jupiter．api．Assertions．＊；사용

### 앞으로 이 부분은 반복 설명하지 않겠다

### ［주의！영상과 다른 점］－＠RunWith 제거

스프링 부트 3．x 부터는＠RunWith 를 사용하지 않는다．제거하면 된다．

。 영상 화면：＠RunWith（SpringRunner．class）사용（JUnit4에서 필요）
。 수정 내역：＠RunWith（SpringRunner．class）사용하지 않음

### 앞으로 이 부분은 반복 설명하지 않겠다

### ［주의！영상과 다른 점］－중복회원예외 로직

JUnit5부터 테스트에서 예외를 검증하는 방법이 변경되었다．JUnit5부터＠Test 에 예외를 지정할 수 없다．

。 영상 화면：＠Test（expected＝IllegalStateException．class）사용（JUnit4에서 필요）
。 수정 내역：assertThrows（예외，람다）사용，람다를 실행했을 때 지정한 예외가 발생하지 않으면 테스트가 실패한다．

### 필독！주의！

테스트를 실행하기 전에 처음 프로젝트 환경설정에서 사용한 다음 3 가지 코드는 반드시 제거해야 한다．

－src 하위：
－jpabook．jpashop．Member
－jpabook．jpashop．MemberRepository
－test 하위：
－jpabook．jpashop．MemberRepositoryTest

제거한 후에 실행이 잘 안된다면 프로젝트 하위에 있는 build 폴더를 삭제하고 다시 실행하자．

### 기술 설명

－＠RunWith（SpringRunner．class）：스프링과 테스트 통합→ 최신 버전에서는 사용하지 않는다．자동으로

통합된다.

- @SpringBootTest : 스프링 부트 띄우고 테스트(이게 없으면 @Autowired 다 실패)
- @Transactional : 반복 가능한 테스트 지원, 각각의 테스트를 실행할 때마다 트랜잭션을 시작하고 테스트가 끝나면 트랜잭션을 강제로 롤백 (이 어노테이션이 테스트 케이스에서 사용될 때만 롤백)

기능 설명

- 회원가입 테스트
- 중복 회원 예외처리 테스트

참고: 테스트 케이스 작성 고수 되는 마법: Given, When, Then
([http://martinfowler.com/bliki/GivenWhenThen.html](http://martinfowler.com/bliki/GivenWhenThen.html))
이 방법이 필수는 아니지만 이 방법을 기본으로 해서 다양하게 응용하는 것을 권장한다.

### 테스트 케이스를 위한 설정

테스트는 케이스 격리된 환경에서 실행하고, 끝나면 데이터를 초기화하는 것이 좋다. 그런 면에서 메모리 DB를 사용하 는 것이 가장 이상적이다.
추가로 테스트 케이스를 위한 스프링 환경과, 일반적으로 애플리케이션을 실행하는 환경은 보통 다르므로 설정 파일을 다르게 사용하자.
다음과 같이 간단하게 테스트용 설정 파일을 추가하면 된다.

- test/resources/application.yml

```
spring:
# datasource:
# url: jdbc:h2:mem:testdb
# username: sa
# password:
# driver-class-name: org.h2.Driver
# jpa:
# hibernate:
# ddl-auto: create
# properties:
# hibernate:
    # show_sql: true
# format_sql: true
# open-in-view: false
```

```
logging.level:
    org.hibernate.SQL: debug
# org.hibernate.type: trace
```

이제 테스트에서 스프링을 실행하면 이 위치에 있는 설정 파일을 읽는다.
(만약 이 위치에 없으면 src/resources/application.yml을 읽는다.)

스프링 부트는 datasource 설정이 없으면, 기본적을 메모리 DB를 사용하고, driver-class도 현재 등록된 라이브러를보고 찾아준다. 추가로 ddl-auto 도 create-drop 모드로 동작한다. 따라서 데이터소스나, JPA 관련된 별도의 추가 설정을 하지 않아도 된다.
