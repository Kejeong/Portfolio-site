---
title: "Docker 정리"
date: 2026-09-08
order: 2
tags: [Docker]
summary: "Docker, 컨테이너, 이미지의 개념과 이미지를 받는 방법"
source: notion
---

#### Docker란 ?

> `컨테이너` 를 사용하여 각각의 프로그램을 `분리된 환경` 에서 실행 및 관리할 수 있는 툴이다.

#### 컨테이너란 ?

하나의 컴퓨터 환경 내에서 독립적인 컴퓨터 환경을 구성해서, 각 환경에 프로그램을 별도로 설치할 수 있게 만든 개념

- 하나의 컴퓨터 환경 내에서 여러개의 미니 컴퓨터 환경을 구성할 수 있는 형태

#### 이미지란 ? 

프로그램을 실행하는데 필요한 설치 과정, 설정, 버전 정보를 포함하고 있다. 프로그램을 실행하는데 필요한 모든것을 포함하고 있다. 

Nginx란 ? 

여러 기능을 가진 서버 중 하나이다

- 웹서버 (HTML 웹 페이지를 렌더링 시키는 역할)

1. Nginx 이미지 다운로드

```javascript
docker pull nginx
```

1. 이미지가 다운받아졌는지 확인

```javascript
docker image ls
```

1. 컨테이너환경에서 실행

```javascript
docker run --name webserver -d -p 80:80 nginx
```

1. 브라우저에서 [localhost:8080](http://localhost:8080) 확인 

```javascript
docker ps
```

1. 실행시킨 container 종료

```javascript
docker stop webserver
```

#### 이미지 다운받는 방법

```javascript
docker pull nginx

-- 이미지 확인
docker image ls

-- 이미지는 어디에서 다운?
dockerhub 에서 nginx 검색 -> 다운받는 코드가 나옴
```
