---
title: "Vue 3 학습 목차"
date: 2026-03-29
order: 0
series: 학습 목차
tags: [Vue]
summary: "Vue 3 기본편 강의 학습 목차와 Tailwind CSS 설정"
source: notion
---

#### 강의교안

> [https://gymcoding.notion.site/Vue-js-3-cd9bb8ec6fec4ba9b388c808caf61880](https://gymcoding.notion.site/Vue-js-3-cd9bb8ec6fec4ba9b388c808caf61880)

### Vue 3_기본편

---

- [[vue-component-intro|Vue 컴포넌트 개요]]
- [[vue-eslint-prettier|Vue ESLint, Prettier 설정]]
- [[vue-options-vs-composition|Options API vs Composition API]]
- [[vue-project-structure|Vue 프로젝트 구성]]

- [[vue-composition-api|Vue Composition API]]
- [[vue-setup|Vue setup 함수]]
- [[vue-template-syntax|Vue 템플릿 문법]]
- [[vue-reactivity|Vue 반응형 기초]]
- [[vue-computed|Vue Computed]]
- [[vue-class-style-binding|Vue Class와 Style 바인딩]]
- [[vue-conditional-rendering|Vue 조건부 렌더링 (v-if)]]
- [[vue-list-rendering|Vue 목록 렌더링 (v-for)]]
- [[vue-directives|Vue 디렉티브]]
- [[vue-events|Vue 이벤트 처리]]
- [[vue-v-model|Vue 양방향 바인딩]]
- [[vue-watch|Vue Watch, WatchEffect]]
- [[vue-bootstrap|Vue에 Bootstrap 설치]]

- [[vue-component|Vue 컴포넌트]]
- [[vue-sfc|Vue Single File Component (SFC)]]
- [[vue-props|Vue Props]]
- [[vue-component-events|Vue 컴포넌트 Events]]
- [[vue-non-prop-attrs|Vue Non-Prop 속성]]
- [[vue-slots|Vue Slots]]
- [[vue-provide-inject|Vue Provide / Inject]]
- [[vue-lifecycle-hooks|Vue 라이프사이클 훅]]
- [[vue-script-setup|Vue script setup]]

#### 프로젝트 실습 (ToDoList)

---

vite + vue3 

- [[vue-todolist|Vue TodoList 실습]]

- tailwindcss 설치 (4.1.X 버전은 아직 릴리즈상태라 3.1.x 버전으로 사용)

```javascript
npm install -D tailwindcss@3 postcss autoprefixer
npx tailwindcss init -p

tailwind.config.js 파일 생성됨
postcss.config.js 파일도 자동으로 같이 생성됨
```

- Tailwind CSS 참고

[Container - Tailwind CSS](https://v3.tailwindcss.com/docs/container)

### Vue 3_실전편

---

- Composable
