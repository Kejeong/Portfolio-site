---
title: "Vue 이벤트 처리"
date: 2026-03-29
order: 14
series: Vue 3 기본 문법
tags: [Vue]
summary: "v-on(@)으로 이벤트를 처리하고 이벤트 수식어를 쓰는 방법"
source: notion
---

- v-on

⇒ @ 단축키로 주로 사용

1. @로 바로 사용

```javascript
<div>
	<button @click="counter += 1">counter {{ counter }}</button>
</div>

const counter = ref(0);
```

1. 메소드르 선언하여 사용

```javascript
<div>
  <button @click="printEventInfo">printEventInfo</button>
</div>

const printEventInfo = (event) => {
	console.log(event.target);
	console.log(event.target.tagName);
};
```

1. 인라인 핸들링에서 event 객체에 접근 ($event) 키워드 사용

```javascript
<button @click="printEventInfo2('hello world', $event)">
  inline event handler
</button>

const printEventInfo2 = (message, event) => {
  console.log('messsage: ', message);
  console.log(event.target);
  console.log(event.target.tagName);
};
```

- 이벤트 수식어

event.preventDefault() ⇒ 이벤트 실행 후 기본 기능을 막는 것

event.stopPropagation() ⇒ 이벤트 전파를 막는 메서드

.stop = e.stopPropagation()

.prevent = e.preventDefaut()

@click.prevent.stop ⇒ 기본기능도 막고 전파도 막을 수 있음. 혼용이 가능

- `.capture` = 캡처 모드를 사용할 때 이벤트 리스너를 사용 가능
- `.self` = 오로지 자기 자신만 호출할 수 있다. 즉, 타깃요소가 `self`일 때 동작
- `.once` = 해당 이벤트는 **한 번만** 실행된다.
- `.passive` = 일반적으로 [**모바일 장치의 성능을 개선**](https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener#improving_scrolling_performance_with_passive_listeners) 하기 위해 터치 이벤트 리스너와 함께 사용됩니다 .

```javascript
<!-- 클릭 이벤트 전파가 중단되었습니다. -->
<a @click.stop="clickA"></a>. 
// stop이벤트를 설정 안할시, Div>p>span 구조에서 span을 클릭했을 때 div까지 이벤트 전파

<!-- 제출 이벤트가 페이지를 다시 로드하지 않습니다. -->
<form @submit.prevent="clickB"></form>
// .prevent 사용시 기능 호출 후 다음 페이지로 넘어가는 (기본기능) 을 실행을 막아줌

<!-- 캡처 모드를 사용할 때 이벤트 리스너를 사용 가능합니다.-->
<!--즉, 내부 엘리먼트를 대상으로 하는 이벤트가 해당 엘리먼트에서 처리되기 전에 여기서 처리합니다. -->
<div @click.capture="doThis">...</div>
// 캡처 모드를 사용할때, 먼저 이벤트를 실행해야 될 때 사용

<!-- event.target이 엘리먼트 자체인 경우에만 트리거를 처리합니다.-->
<!-- 자식 엘리먼트에서는 처리되지 않습니다.-->
<div @click.self="clickB">...</div>
// 클릭한요소가 자기 자신일 때만 동작

<button @click.once="clickDiv"> once </div>
// 한번만 클릭했을 때 동작, 그 후에는 동작 x

<div @scroll.passive="onScroll">...</div>
```

- 키 수식어

특정 키를 확인해야 할때 키 수식어 사용

```javascript
<input type="text" @keyup.enter="addTodo" />
// input에 데이터를 입력 한 후 enter를 누를때만 addTodo가 실행 
```

- `.enter`
- `.tab`
- `.delete` 
- `.esc`
- `.space`
- `.up`
- `.down`
- `.left`
- `.right`

- 시스템 키 수식어

ctrl + Enter 처럼 다음 수식어를 사용하여 키가 눌러진 경우 이벤트 리스너를 설정할 수 있음

```javascript
<input type="text" @keyup.ctrl.enter="addTodo" />
```
