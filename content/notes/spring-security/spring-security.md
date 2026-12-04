---
title: "Spring Security 정리"
date: 2026-09-05
order: 4
tags: [Spring, 보안]
summary: "세션 인증과 토큰 인증의 차이, JWT, Spring Security 구조"
source: notion
---

웹 애플리케이션에서 사용자 인증은 필수요소

전통적으로는 세션 기반 인증을 사용했지만, RESTFul API 및 MSA 환경에서는 JWT 토큰 기반 인증을 선호

**세션 기반 인증 vs. 토큰 기반 인증, 무엇이 다를까?**

✅ **세션 기반 인증**: 서버가 사용자의 로그인 상태를 **세션 저장소(메모리, DB 등)에 관리**하며, 클라이언트는 세션 ID를 쿠키에 저장하여 요청 시 전달

✅ **토큰 기반 인증 (JWT)**: 서버에서 발급한 **토큰을 클라이언트가 직접 관리**하며, 각 요청에 포함하여 인증을 수행 (무상태, Stateless)

#### JWT (Json Web Token)

JWT는 JSON 객체를 사용하여 정보를 안전하게 전달하는 **토큰 기반 인증 방식**입니다.

서버가 사용자를 인증하면, 해당 정보를 포함한 **JWT를 발급**하여 클리언트에 전달하며, 클라이언트는 이 토큰을 통해 인증을 수행합니다.

JWT 특징

- **무상태(Stateless):** 서버가 별도의 세션 저장소를 사용하지 않고, 클라이언트가 토큰을 직접 관리합니다.
- **자체 포함(Self-contained)**: 토큰 내부에 사용자 정보가 포함되어 별도의 DB 조회 없이 인증이 가능합니다.
- **디지털 서명**: JWT는 서명 또는 암호화를 통해 변조를 방지합니다.

JWT 구조

JWT는 `.`으로 구분된 3개의 부분으로 구성됩니다.

- **Header (헤더)** - 토큰의 타입(JWT)과 서명 알고리즘 (예: HS256)
- **PayLoad (페이로드)** - 사용자 정보 및 클레임
- **Signature (서명)** - 변조 방지를 위한 서명

```java
{
  "alg": "HS256",
  "typ": "JWT"
}.
{
  "sub": "user123",
  "exp": 1712345678,
  "role": "USER"
}.
(signature)
```

#### Spring Security 개요

Spring Security는 **웹 애플리케이션의 보안을 담당하는 프레임워크**로,

✅ **인증(Authentication)** - 사용자가 누구인지 확인

✅ **인가** **(Authorization)** - 사용자의 권한을 검사

✅ **일반적인 보안 공격 방어** - CSRF, 세션 고정 공격, CORS 등을 보호하는 역할을 합니다.

Spring Security가 적용되지 않은 경우와 적용된 경우의 **요청 흐름**을 비교해보겠습니다.

Spring Security 적용 전후의 요청 흐름 비교

![[spring-security-1.png|555]]

미적용시

```java
클라이언트 → WAS(FilterChain) → DispatcherServlet → 컨트롤러 → 서비스 → 리포지토리 → DB 
```

적용시

```java
클라이언트 → WAS(FilterChain) → Spring Security FilterChain → DispatcherServlet → 컨트롤러 → 서비스 → 리포지토리 → DB
```

- Spring Security를 적용하면 DispatcherServlet 앞단에서 보안 검사가 이루어지며, 인증(Authentication)과 권한 부여(Authorization)를 필터 체인에서 처리한 후 요청이 컨트롤러로 전달됩니다.

Spring Security 필터 체인 동작원리

![[spring-security-2.png|426]]

Spring Security 의존성을 추가하면, 애플리케이션의 FilterChain 앞단에 FilterChainProxy가 자동으로 등록됩니다.

이 FilterChainProxy는 여러 개의 Security 필터들을 포함하고 있으며, **각 필터가 순차적으로 실행되면서 요청을 처리**합니다.

🔹 **Spring Security의 주요 필터들**

|   |   |
| --- | --- |
| **필터** | 역할 |
| **SecurityContextPersistenceFilter** | 인증 정보를 유지하는 필터 (SecurityContext 관리) |
| **UsernamePasswordAuthenticationFilter** | 기본적인 사용자 로그인 처리 (폼 로그인) |
| **BasicAuthenticationFilter** | HTTP Basic 인증 방식 처리 |
| **JwtAuthenticationFilter** **(커스텀 필터)** | JWT 토큰을 이용한 인증 처리 |
| **ExceptionTranslationFilter** | 인증 및 권한 예외 처리 |
| **FilterSecurityInterceptor** | 최종적으로 접근 권한을 검사하는 필터 |
