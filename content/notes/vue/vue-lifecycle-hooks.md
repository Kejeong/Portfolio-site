---
title: "Vue 라이프사이클 훅"
date: 2026-03-29
order: 25
series: Vue 3 컴포넌트
tags: [Vue]
summary: "컴포넌트 생성부터 해제까지 각 단계에서 실행되는 라이프사이클 훅"
source: notion
---

컴포넌트 라이프 사이클의 각 단계에서 실행되는 함수들을 라이프사이클 훅이라 함

<컴포넌트 인스턴스가 생성되는 단계>

1. Creation (생성) - beforeCreate, created, setup

⇒ 컴포넌트를 초기화하는 단계 / 가장먼저실행

⇒ 아직 돔에 접근 불가

1. Mounting (장착) - onBeforeMount, onMounted

⇒ DOM에 컴포넌트를 삽입하는 단계

⇒ onMounted() 부터는 마운팅이 되었기 때문에 DOM에 접근할 수 있음

⇒ 부모가 먼저 마운팅→ 그 후에 자식 컴포넌트 마운팅

1. Updating (변경)  - onbeforUpdate, onUpdated

⇒ 컴포넌트에서 사용하는 반응형데이터가 변경되거나 재렌더링 될때

1. Destruction (소멸) -

onBeforeUnmount - 컴포넌트가 마운트 해제되기 직전에 호출

onUnmounted- 컴포넌트가 마운트 해제된 후 호출

가장먼저 실행되는 함수

1. setup()-Composition API
  before created

  created Hook 

  ⇒ Composition API에서는 지원 x setup 함수를 사용하여 훅 사용

1. before mount -DOM 이 마운트 될때
  mounted 

1. beforeupdate - 컴포넌트가 변경이 일어났을때
  updated

1. Beforeunmounted - 컴포넌트가 소멸이 될때
  unmounted
