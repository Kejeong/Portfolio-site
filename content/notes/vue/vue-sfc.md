---
title: "Vue Single File Component (SFC)"
date: 2026-03-29
order: 19
series: Vue 3 컴포넌트
tags: [Vue]
summary: "템플릿, 스크립트, 스타일을 한 파일에 담는 Single File Component"
source: notion
---

- <template>

⇒ 최상위 레벨, 최대 하나의 블록만 생성이 가능

- <script>

⇒ 최대 하나의 블록만 포함이 가능

- <script setup>

⇒ setup속성을 가지고 있는 script 블록

- <style>

⇒ style 블록은 여러개를 가질 수 있음 

- 전처리기 

⇒ lang 속성을 사용하여 전처리기 언어 선언 가능

```javascript
<script lang="ts">  // 일반적으로 TypeScript를 사용
</script>
```

- Src 파일 가져오기

⇒ 여러개의 싱글 파일 컴포넌트를 가지고 오려면 src 속성을 사용하여 가지고 올 수 있음

#### CSS 기능

<style> 태그에 scoped 속성이 있는 경우 해당 css는 현재 컴포넌트 요소에만 적용이 가능 (외부에서 사용x)

```javascript
<style scoped>
...
</style>
```

#### CSS모듈

<style module>은 css 모듈로 컴파일 ⇒ 스타일 내장객체로 표현됨

```javascript
<style module>
...
</style>

{{$style}}
:class="$style.red"
```

v-bind() 를 통해 동적으로 css 연결도 가능
