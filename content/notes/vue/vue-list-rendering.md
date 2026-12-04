---
title: "Vue 목록 렌더링 (v-for)"
date: 2026-03-29
order: 12
series: Vue 3 기본 문법
tags: [Vue]
summary: "v-for로 배열과 객체 목록을 렌더링하는 방법"
source: notion
---

- v-for

```javascript
// 배열인 목록들을 렌더링 할 수 있음
<li v-for="(item, index) in items" :key="item.id">
  {{ item.message }}
</li> 
```

```javascript
const items = reactive([
  { id: 1, message: 'Java' },
  { id: 2, message: 'HTML' },
  { id: 3, message: 'CSS' },
  { id: 4, message: 'JavaScript' },
]);
```

⇒ 기본문법 : v-for = “item in items”

⇒ v-for=”(item, index) in items” 를 사용해서 배열 인덱스도 가지고 올 수 있음

:key 값에는 고유한 값을 지정을 해야함 (vue 2.2.0부터 필수)

- 특정 조건에 따라 배열의 값을 렌더링 하려면 ?  (v-for과 v-if는 같이 쓸 수 없음)

```javascript
<template v-for="(item, index) in items" : key="item.id">
	<li v-if="item.id % 2 == 0"> 
		ID: {{ item.id }} 인덱스: {{ index }}, {{ item.mesesage}} </li>
</template>
```

- compute()로도 활용이 가능

- Array Api - 실무에서 자주사용하는 API 모음

[자바스크립트 유용한 Array API | map, reduce, filter, some, every | 실무에서 자주 사용하는 API](http://youtube.com/watch?v=bIHvodwsO-o)

map() 

some()

every()

filter()

reducde()

- v-for 객체

객체의 속성을 반복할 수도 있음

```javascript
<li v-for="(value, key, index) in myObject" :key="key">
	{{ key }} - {{ value }} - {{ index }}
</li>
```

```javascript
const myObject = reactive({
  title: '제목입니다.',
  author: '홍길동',
  publishedAt: '2016-04-10',
});
```
