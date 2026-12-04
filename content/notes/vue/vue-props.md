---
title: "Vue Props"
date: 2026-03-29
order: 20
series: Vue 3 컴포넌트
tags: [Vue]
summary: "부모 컴포넌트에서 자식 컴포넌트로 데이터를 전달하는 props"
source: notion
---

부모컴포넌트 → 자식컴포넌트로 데이터를 전달하는 방법

컴포넌트에 등록할 수 있는 사용자 정의 속성

#### Props 선언

외부에서 데이터를 받아올 수 있음

- 문자열 배열로 선언

```javascript
export default {
	props: ['title'],
	setup(props) {
		console.log(props.title)
	}
}
```

- 객체로 선언

```javascript
<div>
	<AppCard :title="post.title" :contents="post.contents">
</div>

export default {
	setup() {
		const post = reactive({
			title: '제목'
			contents: '내용1'
		});
		return {post};
	}
};
```

- v-for 로 선언

```javascript
<div v-for="post in posts" :key="post.id" class="col col-4">
	<AppCard :title="post.title" :contents="post.contents">
</div>

export default {
	setup() {
		const posts = reactive([
			{title: '제목', contents: '내용1'},
			{title: '제목', contents: '내용1'},
			{title: '제목', contents: '내용1'},
		]);
		return {post};
	}
};
```

⇒ 객체타입으로 detatil 하게 선언하는 것을 권장

type : String, Number, Boolean, Array, Object

default: 속성값이 비어있거나 undefined로 전달받는 경우 기본값 선언

required: 속성값이 필수라면 true로 설정

validator : 속성값의 유효성 검사

#### Props 사용

```javascript
// template에서 바로 사용
<template>
	<p>{{ title }} </p>
</template>
```

```javascript
// setup() 함수의 매개변수로 props객체를 받아 사용
export default {
	setup(props) {
		return { };
	},
};
```

⇒ props 선언시에는 camelCase 사용

#### 단방향 데이터 흐름

상위 속성과 하위 속성간에 단방향 바인딩으로 형성 → 상위 속성이 업데이트되면 하위속성이 업데이트

⇒ props 사용

하위속성이 업데이트 → 상위속성 업데이트 x  (데이터 흐름 추론의 어려움)

⇒ emit 사용  

#### Boolean Casting

```javascript
// disabled="true" 전달하는 것과 동일
<MyComponent disabled />

// disabled="false" 전달하는 것과 동일
<MyComponent />
```
