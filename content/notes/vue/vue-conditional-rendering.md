---
title: "Vue 조건부 렌더링 (v-if)"
date: 2026-03-29
order: 11
series: Vue 3 기본 문법
tags: [Vue]
summary: "v-if, v-else, v-show로 렌더링 조건 정하기"
source: notion
---

- v-if

```javascript
<h1 v-if="visible">Hello Vue3!</h1>
```

⇒ 렌더링 조건을 결정

- v-else

```javascript
<h1 v-if="visible">Hello Vue3!</h1>
<h1 v-else>Good bye!</h1>
```

⇒ v-if가 거짓일 때 v-else가 실행

- v-else-if

v-if에 대한 else if . 여러조건을 설정 할 수 있음

여러개의 요소를 v-if 로 연결하고 싶다면 ? template를 사용 !

```javascript
<template v-if="visible">
  <h1>Title</h1>
  <p>Paragraph 1</p>
  <p>Paragraph 2</p>
</template>
```

- v-show

```javascript
<h1 v-show="show">Title</h1>
<button @click="show = !show">toggle show</button>
```

⇒ 특정 조건의 렌더링 여부를 결정할 수 있음

element에서는 내용이 보이지만, 스타일속성은 안보이게 처리

- v-if 와 v-show의 차이 ? 

v-if는 실제로 값이 렌더링. 조건부의 조건이 true가 되기 전까지 렌더링이 안됨. 전환할 때 DOM이 제거되고 생성 → 전환비용이 높음, 

v-show는 초기 조건과 상관없이 일단 렌더링.  스타일(ex) display:none; )만 변경이 되는 것을 볼 수 있음

→ 자주 전환해야 하는거면 v-show를 사용하는게 더 적합

- v-if 와 v-for를 함께 사용하는 것을 권장하지 않음 (스타일 가이드 참고)

v-if > v-for
