---
title: "Vue 템플릿 문법"
date: 2026-03-29
order: 7
series: Vue 3 기본 문법
tags: [Vue]
summary: "텍스트 보간, v-html, 속성 바인딩 등 Vue 템플릿 기본 문법"
source: notion
---

가장 기본 문법 : {{ data }}

message값은 상태값에 따라 계속 변경

```javascript
<template>
  <div>
    <h2>보간법</h2>
    <p>{{ message }}</p>
    <p v-once>{{ message }}</p>
    <button v-on:click="message = message + '!'">click</button>
  </div>
</template>

<script>
import {ref} from 'vue';

  export default {
    setup() {
      const message = ref("안녕하세요!");
      return {
        message,
      }
    }
  }
</script>
```

#### v-once 

→ 데이터가 변경되어도 갱신되지 않는 일회성

#### v-html

```javascript
<h2> 텍스트: {{ rawHtml }} </h2>
<h2> v-html <span v-html="rawHtml"></span></h2>
```

그냥 텍스트로 rawHtml 입력시 html이 그대로 출력 → <strong>안녕하세요</strong>

v-html을 선언하면 rawHtml이 적용되어서 출력

- 주의할점

웹사이트에서 임의의 HTML을 동적으로 렌더링하면 XSS취약점으로 이어질 수 있음

HTML태그를 보여주는 사례는 신뢰할 수 있는 콘텐츠에서만 제공

#### v-bind (속성 바인딩)

속서의 데이터를 바인딩 하기 위해서는 vbind 디렉티브 활용

v-vind → : (콜론)으로 줄여쓰기 가능

```javascript
<div :title="dynamicTitle">마우스를 올려보세요.</div>
<input type="text" (v-vind):disabled="isInputDisabled" />
```

다중속성을 객체로 한꺼번에 바인딩이 가능

```javascript
<input v-bind="attrs" />

const attrs = {
	id: 'password-id',
	type: 'password',
	placeholder: '비밀번호를 입력해주세요'
}
```
