---
title: "Vue 양방향 바인딩"
date: 2026-03-29
order: 15
series: Vue 3 기본 문법
tags: [Vue]
summary: "v-model로 입력 폼과 데이터를 양방향으로 바인딩하기"
source: notion
---

- v-bind : 단반향 바인딩.
- v-model : 양방향 바인딩

```javascript
<input
  :value="text"
  @input="event => text = event.target.value" />  // 이와 같은 방식은 번거로움
```

v-bind 일때, text가 변경이 될때 value 값도 변경

하지만 폼과 같은 입력 요소의 상태(value값)이 변경이 될때 text도 같이 변경이 되어야하는 경우가 있음

```javascript
<input v-model="text" />
```

⇒ vue에서는 v-model 디렉티브를 제공

- textarea

```javascript
<textarea v-model="textareaValue"></textarea>
```

v-model은 HTML 요소에 따라 서로다른 속성과 이벤트를 사용

`input type=”text”`와 `textarea`는 `value` 속성과 `input` 이벤트를 사용

`checkbox`와 `radio`버튼은 `checked` 속성과 `change` 이벤트를 사용

`select` 태그는 `value` 속성과 `change` 이벤트를 사용

- checkbox

```javascript
<input
  type="checkbox"
  :checked="checkboxValue"
  @change="(event) => (checkboxValue = event.target.checked)"
/>

<input type="checkbox" v-model="checkboxValue" />
```

- radio

```javascript
< :checkeed="radioValue === 'A'" @change="event => (radioValue = event.target.value)" >

<label>
  <input type="radio" name="type" value="O" v-model="radioValue" />O형
</label>
<label>
  <input type="radio" name="type" value="A" v-model="radioValue" />A형
</label>
```

- select

```javascript
< :value="selectValue" @change="event => (selectValue = event.target.value)" >

<select v-model="selectValue">
  <option value="html">HTML 수업</option>
  <option value="css">CSS 수업</option>
  <option value="javascript">JavaScript 수업</option>
</select>
```

- v-model 수식어

.lazy

⇒ v-model은 각 input 이벤트 후 입력과 데이터를 동기화

⇒ lazy 수식어를 추가하여 change 이벤트 이후에 동기화 가능 (어떠한 포커스가 변경이 됐을 때)

```javascript
<input v-model.lazy="text" />
```

.number

⇒ 기본적으로 String으로 입력을 받음

⇒ number타입으로 형변환 되기를 원한다면 다음 수식어 추가

```javascript
<input v-model.number="text" />
```

.trim

⇒ 사용자가 입력한 데이터의 앞뒤 공백을 제거

```javascript
<input v-model.trim="text" />
```
