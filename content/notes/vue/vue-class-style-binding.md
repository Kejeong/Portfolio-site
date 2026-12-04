---
title: "Vue Class와 Style 바인딩"
date: 2026-03-29
order: 10
series: Vue 3 기본 문법
tags: [Vue]
summary: ":class와 :style로 클래스와 스타일을 동적으로 바인딩하기"
source: notion
---

클래스를 동적으로 바인딩 하기위해 :class(v-bind class)를 사용

⇒ v-vind가 :로 생략이 가능

```javascript
<div>
	class="text"
	:class="{active: isActive, 'text-danger' : hasError}"
</div>
```

⇒ class에서는 다음과 같이 혼용해서 사용이 가능 (오직 class에서만)

```javascript
<template>
	<div>
		<div
			class="text"  // 배열에는 삼항연산자, 일반 텍스트 올수 있음
			:class="[isActive ? 'active-class' : 'class', errorClass, classObject]"
		>
			텍스트 입니다.
		</div>
		<button v-on:click="toggle">toggle</button>
		<button v-on:click="hasError = !hasError">toggleError</button>
	</div>
</template>

<script>import { computed } from 'vue';
import { reactive, ref } from 'vue';

export default {
	setup() {
		const isActive = ref(true);  // 바인딩 O
		const hasError = ref(false);  // 바인딩x

		// 인라인 형태가 아닌 객체로도 선언이 가능함
		const classObject = reactive({
		 	active: true,
		 	'text-danger': true,
	  });

		// active되는 상태가 많으면 computed로 활용가능
		const classObject = computed(() => {
			return {
				active: true,
				'text-danger':true,
				'text-blue': true,
			};
		});

		const activeClass = ref('active');
		const errorClass = ref('error');

    // isActive 상태를 반대로 토글하는 메소드
		const toggle = () => {
			isActive.value = !isActive.value;
		};
		return { isActive, toggle, hasError, classObject, activeClass, errorClass };
	},
};
</script>

<style scoped>
.active {
	font-weight: 900;
}
.text-danger {
	color: red;
}
</style>
```

⇒ activeClass, errorClass등 배열로도 선언이 가능

⇒ 배열안에 삼항연산자도 가능

Style도 class처럼 객체나 배열로 바인딩이 가능, computed() 활용 가능

```javascript
<div :style="styleObject"> </div>  // 인라인형태

setup() {
	const styleObject = reactive({  
		color: 'red',
		fontSize: '13px'
	});
	return {styleObject};
}
```
