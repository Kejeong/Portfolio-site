---
title: "Vue 컴포넌트 개요"
date: 2026-03-29
order: 1
series: Vue 3 시작하기
tags: [Vue]
summary: "UI를 재사용하기 위한 Vue 컴포넌트의 개념"
source: notion
---

컴포넌트란 

UI를 재사용할 수 있도록 정의한 것. 

컴포넌트를 분리하여 필요할 때 마다 재사용 가능

컴포넌트 만들기

> 💡 
>
> 컴포넌트 정의 → 컴포넌트 등록 → 컴포넌트 사용

컴포넌트시스템

여러개의 컴포넌트들로 구성된 애플리케이션

개발자도구 → Vue → 최상위 <Root> ?

⇒ const app = Vue.createApp({})) 할 때 사용하는 옵션

컴포넌트 정의

1. 문자열 템플릿

src > components > AppHeader.js, AppNav.js, Appview.js, BookComponents.js

src > App.js

src > main.js

각각의 컴포넌트로 분리 후 export or import 

그러면 index.html에서는 <script> </script>에서 main.js만 호출하면 화면이 간결해짐

⇒ 모듈 시스템을 사용하기 위해서는 <script type=”module” src=””> 를 지정해야함 !! 

1. Single FIle Component → .vue파일 (실무에서는 해당방법 사용)

```javascript
<template>
	<header>
		<h1>header</h1>
	</header>
</template>
<script>
export default {};
</script>
<style>
</style>
```

⇒ Single File Component 로 하려면 vite나 Vue CLI와 같은 빌드 도구가 필요

vite를 설치하려면 → 프로젝트 루트 > npm init -y

package.json이 설치됨

프로젝트를 CDN이 아닌 npm으로 관리를 해야함 → npm 라이브러리 필요

1. npm install vue
1. npm install vite
1. npm install @vitejs/plugin-vue → vite plugin설치 위함

(@vitejs/plugin-vue는 vite.config.js를 참조함 → 해당파일도 복붙)

```javascript
"scripts": {
		"dev" : "vite"
}
```

스크립트에 dev 서버추가 

1. npm run dev
