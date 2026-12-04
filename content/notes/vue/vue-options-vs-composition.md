---
title: "Options API vs Composition API"
date: 2026-03-29
order: 3
series: Vue 3 시작하기
tags: [Vue]
summary: "Vue의 두 가지 API 스타일, Options API와 Composition API 비교"
source: notion
---

vue3에서는 Composition API 사용 권장

[vuejs.org](http://vuejs.org) > API Preference 토글을 통해 Options, Composition 차이확인 가능

Options API는 논리적 관심사를 처리하는 코드가 파일의 다른 부분에 분산되어 있어 코드를 분석하기가 힘듬

ex) data(), methods(), mounted()등 옵션 혼합 사용

```javascript
<template>
	<div>
		<button @click="increment">Counter: {{ counter }}</button>
	</div>
</template>

<script>
export default {
	data() {
		return {
			counter: 0,
		};
	},
	methods: {
		increment() {
			this.counter++;
		},
	},
	mounted() {
		console.log('애플리케이션이 마운트 되었습니다!');
	},
};
</script>
```

이러한 점을 보완하기 위해 Composition API 가 나옴

⇒ 동일한 논리적 관심사 코드를 그룹화할 수 있으며 따로 유틸파일로 분리가 가능.

⇒  코드를 분석하기 쉽고 유지보수가 용이

⇒ Composable 함수 형태로 효율적인 로직 재사용이 가능함

```javascript
<template>
	<div>
		<button>Counter: {{ counter }}</button>
	</div>
</template>

<script>
import { onMounted, ref } from 'vue';

export default {
	setup() {
		const counter = ref(0);

		const increment = () => counter.value++;

		onMounted(() => {
			console.log('애플리케이션이 마운트 되었습니다!');
		});

		return {
			counter,
			increment,
		};
	},
};
</script>
<style lang="scss" scoped></style>
```

- Vue 공식문서 참고

[Vue.js](https://vuejs.org/guide/extras/composition-api-faq.html#why-composition-api)
