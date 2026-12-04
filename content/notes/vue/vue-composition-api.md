---
title: "Vue Composition API"
date: 2026-03-29
order: 5
series: Vue 3 기본 문법
tags: [Vue]
summary: "ref, reactive 등 Composition API의 반응형 API"
source: notion
---

- 반응형 API (Reactivity API)
  반응하는 데이터와 관련된 API 세트 → ref(), isRef()

```javascript
<template>
	<div>
		<h2>반응형</h2>
		<p>{{ reactiveMessage }}</p>
		<button v-on:click="addReactiveMesssage">Add message</button>
		<h2>일반</h2>
		<p>{{ normalMessage }}</p>
		<button v-on:click="addNormalMesssage">Add message</button>
	</div>
</template>

<script>
import { isRef, ref } from 'vue';

export default {
	setup() {
		// 반응형 상태 선언
		const reactiveMessage = ref('Reactive Message');
		// 일반 변수 선언
		let normalMessage = 'Normal Message';

		const addReactiveMesssage = () => {
			reactiveMessage.value = reactiveMessage.value + '!';
		};
		const addNormalMesssage = () => {
			normalMessage = normalMessage + '!';
		};

		return {
			reactiveMessage,
			normalMessage,
			addReactiveMesssage,
			addNormalMesssage,
		};
	},
};
</script>
```

⇒ 반응형 API 를 사용할 경우, 버튼을 클릭할 때마다 reactiveMessage의 상태값이 계속 변경됨

- 라이프사이클 

Vue 인스턴스나 컴포넌트가 생성될 때 사전에 정의된 몇 단계를 거치게되는데 이를 라이프 사이클

<라이프사이클 다이어그램>

![[vue-composition-api-1.png]]

- 라이프사이클 훅
  라이프사이클 단계에서 실행되는 함수를 라이프사이클 훅이라고 부름

- onMounted() → 구성요소가 마운트된 후 호출될 콜백을 등록
- onUpdated()
- onUnmounted()

[Vue.js](https://vuejs.org/api/composition-api-lifecycle.html)

컴포지션 API를 사용하는 경우, `import`해서 가져온 API 함수들을 사용하여 컴포넌트의 로직를 정의합니다. SFC에서 컴포지션 API는 일반적으로 `<script setup>`과 함께 사용됩니다. `setup` 속성은 Vue가 더 적은 코드 문맥으로 컴포지션 API를 사용하고, 컴파일 시 의도한대로 올바르게 동작할 수 있게 코드를 변환하도록 하는 힌트입니다. 예를 들어 `<script setup>`에 `import` 되어 가져온 객체들과 선언된 최상위 변수 및 함수는 템플릿에서 직접 사용할 수 있습니다.
