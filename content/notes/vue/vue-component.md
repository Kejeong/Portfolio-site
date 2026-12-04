---
title: "Vue 컴포넌트"
date: 2026-03-29
order: 18
series: Vue 3 컴포넌트
tags: [Vue]
summary: "Vue 컴포넌트를 정의하고 등록해서 사용하는 방법"
source: notion
---

컴포넌트는 UI를 재사용할 수 있도록 정의한 것

UI를 독립적으로 나눔으로써 코드의 유지보수를 높임

컴포넌트 정의 → 컴포넌트 등록 → 컴포넌트 사용

#### 컴포넌트 정의방법

1. Single-File Component (실무에서 가장많이  사용)

⇒ template, script, style 를 가진 파일

⇒ 확장자 *.vue를 가진 파일

1. 문자열 템플릿 (String template)
1. 

#### 컴포넌트 등록

1. 전역등록

⇒ Vue 애플리케이션에서 전역적으로 해당 컴포넌트를 사용할 수 있음

```javascript
import { createApp } from 'vue';
import App from './App.vue';

import GlobalComponent from './components/GlobalComponent.vue';

const app = createApp(App)
app.component('GlobalComponent', GlobalComponent)
app.mount('#app');
```

1. 지역등록

```javascript
// ParentComponent.vue 파일
import ChildComponent from './ChildComponent.vue'

export default {
	components: {  // 자식 컴포넌트를 선언하면 ParentComponent에서만 사용가능
		ChildComponent
	},
	setup() {
		// ...
	}
}
```

⇒ 전역등록이 편리하지만, vite와 같은 빌드시스템을 사용하는 경우 컴포넌트를 사용하지 않더라도 계속해서 빌드에 해당 컴포넌트가 포함이 되어 파일 크기가 클 수 있음

#### 컴포넌트 사용

<template> 에서 원하는 만큼 사용 가능

⇒ 컴포넌트를 사용할 때마다 해당 컴포넌트의 새 인스턴스가 생성 (setup() 함수가 실행)

PascalCase를 이름으로 사용 많이함 → IDE에서도 자동완성기능 제공

하나의 활성 인스턴스만을 갖는 컴포넌트는 접두사 The로 시작. → vue 공식문서 참고
