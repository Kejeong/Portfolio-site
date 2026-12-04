---
title: "Vue 컴포넌트 Events"
date: 2026-03-29
order: 21
series: Vue 3 컴포넌트
tags: [Vue]
summary: "자식 컴포넌트에서 부모 컴포넌트로 이벤트를 보내는 emit"
source: notion
---

부모 컴포넌트 → 자식 컴포넌트 (props)

자식 컴포넌트 → 부모 컴포넌트 (emit)

- emit 메소드 사용 (자식컴포넌트에서 선언), 파라미터 여러개도 넘길 수 있음

```javascript
<template>
	<button @click="$emit('createPost')"> 버튼</button>
</template>
```

- 부모 컴포넌트에서 `v-on`(또는 `@`)을 사용하여 이벤트를 수신

```javascript
<PostCreate @create-post="createPost" /> </PostCreate> // createPost 메소드 호출
```

- setup(props, context) → context 객체로도 사용가능

```javascript
<PostCreate @create-post="createPost" /> </PostCreate> // createPost 메소드 호출

setup(props, context) {
	const createPost = () => {
		context.emit('createPost', 111, 2, 3, 'ㅇㅇㅇ');
	};
	return {createPost};
}
```

- context → {emit} 으로도 사용가능

```javascript
setup(props, {emit}) {
	const createPost = () => {
		emit('createPost', 111, 2, 3, 'ㅇㅇㅇ');
	};
	return {createPost};
}
```

⇒ vue3에서는 emits옵션을 사용하여 이벤트를 선언할 수 있음

emits: [’createPost’]

** 객체문법으로 선언할 경우 validation로직을 추가할 수 있음 validation이 없다면 null로 설정**

Q. 근데 validation을 선언하지 않아도 잘 동작했는데 굳이 선언을 해야하나 ? 

⇒ 선택사항이지만 컴포넌트가 작동하는 방식을 좀 더 문서화하기 위해서는 모든 이벤트를 정의하는 것이 좋음

```javascript
export default {
  emits: {
		// 유효성 검사가 없는 이벤트 선언
		someEvent: null,

		// 유효성 검사가 있는 이벤트 선언
		someSubmit: (result) => {
			if (email && password) {
	      return true
	    } else {
	      console.warn('result 값이 비어있습니다!')
	      return false
	    }
		}
	},
  setup(props, context) {
    context.emit('someEvent', 'Hello World!')
  }
}
```

#### emit과 emits의 차이 ? 

emits → 이 컴포넌트가 어떤 이벤트를 보낼 수 있는지 선언

```javascript
<!-- Child.vue -->
<script>
export default {
  emits: ['myEvent'], // 이 컴포넌트에서 발생시킬 이벤트 정의
}
</script>
```

emit → 실제로 이벤트를 발생 (실행)

```javascript
<!-- Child.vue (script setup 방식) -->
<script setup>
const emit = defineEmits(['myEvent']); // 이벤트 이름을 선언

function sendData() {
  emit('myEvent', '안녕하세요!'); // 실제 이벤트 발생 (내부에서 emit을 호출)
}
</script>
```

#### 컴포넌트안에서 computed() 를 사용하여 v-model 사용가능

Computed()는 읽기전용이지만 getter setter로 정의하면 쓰기도 가능

```javascript
<template>
  <label>
    {{ label }}
    <input type="text" v-model="value" />
  </label>
</template>
<script>
import { computed } from 'vue';

export default {
  props: ['modelValue', 'label'],
  emits: ['update:modelValue'],
  setup(props, context) {
    const value = computed({
      get() {
        return props.modelValue;
      },
      set(value) {
        context.emit('update:modelValue', value);
      },
    });
    return {
      value,
    };
  },
};
</script>
```
