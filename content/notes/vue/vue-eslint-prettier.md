---
title: "Vue ESLint, Prettier 설정"
date: 2026-03-29
order: 2
series: Vue 3 시작하기
tags: [Vue]
summary: "Vue 프로젝트에 ESLint와 Prettier를 설정하는 방법"
source: notion
---

vite.config.js 

*vite의 환경설정 파일

alias: {

‘@’ : fileURLToPath

}

⇒ 다른 파일에서 import 할 때 ‘@’을 통해 ./src 디렉토리 경로에 접근이 가능

pakage.json

npm으로 관리하기 위해서 프로젝트의 정보를 담고있다고 생각

node_modules

의존된 모듈이 설치된 디렉터리

> 💡 
>
> Vue 스타일 가이드 (우선규칙 : 필수) → Vue 공식페이지에서 자세히 볼 수 있음
> 
> 1. 컴포넌트 이름에 합성어 사용
> 1. Props 상세 정의

EsLint : 코드검사기. 코드에 에러가 있는지 검사해주는 도구

Prettier: 코드 포매터로 코드를 일관성있고 예쁘게 정렬해주는 도구

.eslintrc.cjs

@eslint:recommend :  체크표시된 항목들을 자동으로 검사

@vue/eslint-config-prettier : 불필요한 규칙이나 ESLint와 프리티와의 충돌할 수 있는 규칙을 끄는 충돌방지용 패키지

커스텀 컨벤션(룰)을 추가하려면 .eslintrc.cjs에서 “rules” 추가

> 새로운버전에 대한 ESLint, Prettier → eslint.config.js 파일에 작성

eslint 규칙에 대한 정보 확인 → [eslint.org](http://eslint.org) 홈페이지 > rules에서 확인가능

settings.json → ESLint 기반으로 Format On Save 설정

eslint.validate : 검사해야하는 언어를 ESLint 확장에 알려줌

editor.codeActionOnSave : Vs Code의 저장 이벤트에 대한 훅

```javascript
// settings.json
{
    "eslint.validate": [
        "javascript",
        "javascriptreact",
        "typescript",
        "typescriptreact",
        // "html",  // 삭제
        "vue",
        "markdown"
    ],
    "editor.codeActionsOnSave": {
        "source.fixAll.eslint": "explicit"
    },
    "editor.tabSize": 2,
}
```
