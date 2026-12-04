---
title: "Vue 프로젝트 구성"
date: 2026-03-29
order: 4
series: Vue 3 시작하기
tags: [Vue]
summary: "Vite로 만든 Vue 프로젝트의 폴더와 설정 파일 구성"
source: notion
---

<CDN>

<script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
 → Vue 설치

```javascript
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <script src="https://unpkg.com/vue@3/dist/vue.global.js"></script>
    <title>Vue3</title>
</head>
<body>
    <div id="app">
        <button type="button" v-on:click="counter++">Counter: {{ counter }}</button>
    </div>
    <script>
        const app = Vue.createApp({
             data() {
                return {
                    counter: 100,
                };
             }
        });
        app.mount('#app');
    </script>
</body>
</html>
```

Vue.createApp 을 통해서 인스턴스 생성

data를 통해 counter 속성을 지정

mount()를 통해 렌더링할 컨테이너 위치를 지정할 수 있음

렌더링할 값을 {{}} 템플릿문법을 사용하여 지정

자바스크립트에서는 렌더링 x

1. 선언적 렌더링 : 템플릿 구문 {{ 데이터}} 을 활용하여 데이터를 선언적으로 출력 할 수 있도록 함.
1. Vue는 Javascript 상태 변경을 자동으로 추적하고 변경이 발생하면 DOM을 효율적으로 업데이트

바인딩

```javascript
  <div id="app">
    <input type="text" v-bind:placeholder="message">
  </div>
  <script>
    const Counter = {
      data() {
        return {
          message: '텍스트를 입력해주세요'
        }
      }
    }
    Vue.createApp(Counter).mount('#app')
```

v-bind 속성은 데이터 속성에 바인딩할 때 사용

v- 가 붙은 것을 디렉티브라고 함

이벤트 핸들링

```javascript
<p>{{ message }}</p>
<button type="button" v-on:click="reverseMessage">reverseMessage</button>

methods: {
  reverseMessage() {
    this.message = this.message
      .split('')
      .reverse()
      .join('')
  }
}
```

v-on 디렉티브를 통해 메소드 호출 

양방향

v-bind는 단방향. 

v-model로 설정해야 value값이 변경이 되어도 상태값도 함께 변경

조건문

v-if 특수 속성으로 제어

반복문

```javascript
<li v-for="item in items"> {{ item }} </li>

data() {
	return {
		items: ["사과", "포도", "딸기"]
	}
}
```

- Vue 설치방법
1. CDN  → package로 import하기
1. npm 을 사용하여 import 하기
1. 공식 CLI를 사용하여 프로젝트를 scaffold하고 (기본적인 라이브러리를 설치)

⇒ Vite를 활용하여 프로젝트를 구성하는걸 선호

Vue SFC를 지원하고 매우 가볍고 빠른 빌드 도구 

개발 서버를 구동할때 매우 빠름
