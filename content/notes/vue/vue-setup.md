---
title: "Vue setup 함수"
date: 2026-03-29
order: 6
series: Vue 3 기본 문법
tags: [Vue]
summary: "setup() 함수의 매개변수(props, context)와 사용법"
source: notion
---

- Composition API 사용을 위한 진입점 역할
- 컴포넌트가 생성되기 이전의 훅(함수)

```javascript
<script setup></script>

<template>
  <div>Hello Vue3</div>
  <div>
      {{ counter }}
  </div>
  <div>
      {{ message }}
  </div>
</template>
<script>
import {ref} from "vue";

export default {
  setup() {
    const counter = ref(0);
    const message = ref('Hello Vue3');
    return {
      counter,
      message
    };
  }
}
</script>
<style></style>

```

- setup() 사용시 return값 명시 → {{ }} 템플릿 안에 명시
- ref() 반응형 함수 뿐만 아니라 Method에도 적용 가능
- setup 함수 안에서 반환된 속성은 템플릿에서만 사용이 가능

#### Props

setup() 함수의 첫 번째 매개변수 props (반응형객체)

#### Context

setup() 함수내에서 유용하게 사용할 수 있는 속성을 가짐
