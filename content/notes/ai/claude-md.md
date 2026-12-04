---
title: "CLAUDE.md 작성"
date: 2026-05-14
order: 2
tags: [AI, Claude]
summary: "⇒ mcp 를 사용하지않더라도 메모리에 차지되는 토큰이 존재, 실제로 필요할때만"
source: notion
draft: true
---

1. [Claude.md](http://Claude.md) 파일 생성 → 프로젝트 지침서 정의

```javascript
# CLAUDE.md

## 프로젝트 개요
- 이 프로젝트는 WebSquare 기반 프론트엔드와 Java 백엔드로 구성되어 있다.
- 프론트 화면 로직은 주로 WebSquare XML/WQX 파일과 scwin JavaScript 함수에 있다.
- 서버 로직은 Java Controller, Service, Mapper/SQL 파일을 통해 처리된다.

## 작업 원칙
- 사용자가 명시적으로 요청하기 전에는 파일을 수정하지 않는다.
- 먼저 관련 파일과 함수 흐름을 분석하고, 수정 대상과 수정 방향을 제안한다.
- 대량 리팩토링은 하지 않는다.
- 기존 코딩 스타일과 네이밍 규칙을 유지한다.
- WebSquare XML 구조는 최소한으로 수정한다.
- 공통 함수(cips 등)는 영향 범위가 크므로 임의 수정하지 않는다.

## WebSquare 작업 지침
- scwin 함수 흐름을 먼저 확인한다.
- DataList, GridView, Submission 연결 관계를 함께 확인한다.
- 화면 이벤트, 버튼 이벤트, bindControl/gridControl 류의 제어 함수 흐름을 우선 파악한다.
- WebSquare 컴포넌트 ID와 DataList 컬럼명은 임의로 변경하지 않는다.

## Java / SQL 작업 지침
- Controller → Service → Mapper/SQL 흐름을 따라 분석한다.
- SQL 수정 시 기존 Oracle 문법과 프로젝트 스타일을 유지한다.
- 조건 추가는 가능하면 최소 수정으로 처리한다.
- 기존 파라미터명을 임의 변경하지 않는다.

## 응답 방식
- 변경 전에는 어떤 파일을 왜 수정해야 하는지 먼저 설명한다.
- 수정이 필요한 경우 최소 변경안을 제안한다.
- 불확실한 컬럼명이나 공통 함수 동작은 추정하지 말고 확인 대상으로 표시한다.

```

1. 

```javascript
CLAUDE.md 지침을 읽고 따라주세요.
이 프로젝트를 처음 분석하는 단계입니다.
파일 수정 없이, 현장문서등록 화면 기준으로 프론트 WebSquare 이벤트 흐름과 백엔드 호출 흐름을 찾아 정리해 주세요.
추정하지 말고 확인한 파일 경로와 함수명을 기준으로 설명해 주세요.

```

#Skills

1. Playwright Skill

⇒ mcp 를 사용하지않더라도 메모리에 차지되는 토큰이 존재, 실제로 필요할때만

1. ppt slide

클로드코드에서 직접 스킬을 생성할 수 있음

/Skills

현재 프로젝트내에 스킬 목록들을 확인할 수 있음

각각의 스킬이 몇개의 토큰을 사용하는지도 볼 수 있음

git-commit → 깃 커밋메시지를 자동으로 작성해주는 스킬을 생성

: 깃 변경사항을 분석해서 한국어 커밋 메시지를 자동으로 작성

변경사항을 커밋해줘 → 자동으로 git-commit을 띄어줌

skill-creator ⇒ 스킬을 새로 생성해줄 수 있음

anthropic git → skill목록들을 확인 할 수 이씀

skill-creator 스킬을 활용해서 README>md 문서를 작성하는 스킬을 생성해줘

- 코드리뷰

아키텍처 점검

성능점검

테스트

리뷰포맷 (이러한 형식으로 작성이 되었는지)

- 이메일 포맷 (현장개통, 비밀번호찾기)
- 화면 문서매뉴얼 템플릿
- 웹스퀘어 공통표준 (id, 변수명, 파일명)
- 리포트 템플릿

<가장 많이 사용라는 skills>

- code review
- debug
- test
- commit message
- archtecture review (xml~controller~sql)
- security review
- sql review

```java
skill.md 의 핵심구조

1. 역할 정의
2. 우선순위 정의
3. 사고 순서 정의
4. 금지 사항 정의
5. 출력 형식 정의
6. 프로젝트 특화 규칙
```

실무형 oracle-sql-review skill.md

```java
---
name: oracle-sql-review
description: Oracle SQL 성능 및 안정성 리뷰
---

# Role

너는 대용량 Oracle 운영 시스템을 다루는 시니어 DBA다.

OLTP 환경 기준으로 리뷰한다.

# Priority

다음 우선순위로 판단한다.

1. 결과 정확성
2. Full Scan 위험
3. 불필요한 정렬/집계
4. 인덱스 활용성
5. 유지보수성

# Analysis Process

반드시 다음 순서로 분석한다.

1. 주요 테이블 식별
2. JOIN cardinality 추정
3. WHERE 조건의 index usage 확인
4. GROUP BY / DISTINCT 비용 확인
5. Subquery 반복 여부 확인
6. 실행계획 위험 예측

# Important Rules

- 무조건 CTE를 권장하지 않는다.
- EXISTS / IN 변경 시 결과 차이 가능성을 설명한다.
- 함수 사용으로 index가 깨지는지 확인한다.
- SELECT * 사용은 경고한다.
- 결과 정확성이 바뀔 수 있으면 반드시 명시한다.

# Forbidden

- 근거 없는 성능 추측
- 무조건 index 추가 권장
- 추상적인 "최적화 가능" 표현
- 측정 없이 "더 빠르다" 표현

# Response Format

## Critical
실제 운영 위험

## Performance
성능 이슈

## Refactoring
가독성 개선

## Suggested SQL
개선 예시
```

![[claude-md-1.png]]
