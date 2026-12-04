---
title: "Vue Watch, WatchEffect"
date: 2026-03-29
order: 16
series: Vue 3 기본 문법
tags: [Vue]
summary: "데이터가 바뀔 때 다른 작업을 실행하는 watch와 watchEffect"
source: notion
---

반응형 데이터가 변경이 되었을 때 다른 작업을 수행해야하는 경우가 있음 

Composition API 의 watch 함수를 사용하여 반응형 상태가 변경이 될 때 특정작업을 수행

```javascript
const message = ref('Hello World');

// 반응형 데이터가 변경이 될 때만 callback 함수가 실행
watch(message, (newValue, oldValue) => {
  console.log('newValue: ', newValue);
  console.log('oldValue: ', oldValue);
});
```

watch의 첫번째 매개변수는 ref, reactive, computed, getter, array 타입이 올 수 있음

```javascript
const obj = reactive({ count: 0 });

// 숫자(number)를 전달하기 때문에 작동하지 않음
watch(obj.count, (newValue) => {
	console.log('newValue: ', newValue);
});
```

오브젝트의 속성을 감지하고 싶을 때는 getter를 넣어주면 됨

```javascript
const obj = reactive({ count: 0 });

watch(() => obj.count, (newValue) => {
  console.log('newValue: ', newValue);
});
```

- Deep option

```javascript
const person = reactive({
  name: '홍길동',
  age: 30,
  hobby: '운동',
  obj: {
    count: 0,
  },
});

watch(person, (newValue) => {
  console.log('newValue: ', newValue);
});
```

⇒ 반응형 객체를 직접 watch() 하면 속성 뿐만 아니라 모든 중첩된 속성들까지 감지를 할 수 있음

- immediate 즉시실행

최초에 즉시 실행 (newvalue가 입력되지 않아도 최초에 실행)

```javascript
const message = ref('Hello World!');
const reverseMessage = ref('');

watch(
  message,
  (newValue) => {
    reverseMessage.value = newValue.split('').reverse().join('');
  },
  {
    immediate: true,
  }
);
```

- computed vs Watch

computed

```javascript
const reverseMessage = computed(() =>
  message.value.split('').reverse().join('')
);
```

⇒ ref, reactive 변수의 종속관계를 자동으로 세팅하고자 할 때

⇒ message 값에 따라 reverseMessage가 결정

watch

```javascript
watch(
  message,
  (newValue) => {
    reverseMessage.value = newValue.split('').reverse().join('');
  }
);
```

⇒ ref, reactive 변수의 변경 시점에 특정 액션(call api, push routeemd ) 을 하고자 할 때 

- WatchEffect

WatchEffect는 콜백 함수 안의 반응성 데이터에 변화가 감지되면 자동으로 반응하여 실행

 WatchEffect의 코드는 컴포넌트가 생성될 때 최초로 즉시 실행

- watch vs whatchEffect

⇒ watch는 명시적으로 관찰, 어떠한 데이터를 감시하겠다. 

⇒ watchEffect는 콜백함수 안에서 사용한 반응형 API를 명시 . 즉시 실행
