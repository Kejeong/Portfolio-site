---
title: "Vue 디렉티브"
date: 2026-03-29
order: 13
series: Vue 3 기본 문법
tags: [Vue]
summary: "v-text, v-html, v-bind 등 Vue 기본 디렉티브 정리"
source: notion
---

- v- 가 붙어있는 특수 속성
- 컴포넌트에게 기능을 작동하라고 지시를 해주는 지시문을 말함

- vue 내장 디렉티브

|   |   |
| --- | --- |
| v-text | v-on (@) |
| v-html | v-bind (:) |
| v-show | v-model |
| v-if | v-slot (#) |
| v-else | v-pre |
| v-else-if | v-once |
| v-for | v-cloak |
|  | v-memo |

- v-text

v-text는 문자열 (String)으로 인식

- v-cloak

연결된 컴포넌트가 컴파일을 완료할 때까지 element에 남아있음

언제사용 ? 

 컴포넌트가 준비되기 전까지 v-cloak이 존재. 컴포넌트가 준비가 되면 v-cloak이 사라짐

ex) 로딩바 같은

- v-once

element와 컴포넌트를 한번만 렌더링 함. 

재렌더링을 할 때 하위 element들은 정적인 컨텐츠로 처리  → 업데이트 성능을 최적화하는데 사용

- v-memo (최근에 추가된 디렉티브)

```javascript
<div v-memo="[valueA, vavlueB]"> ...
</div>
```

배열 안의 반응형 데이터가 변경이 됐을 때 그때만 업데이트가 일어남

변경할 반응형 데이터가 없다면 업데이트x

⇒ 성능최적화가 필요할때만 사용

- 디렉티브 구성

![[vue-directives-1.png]]

v-디렉티브 : 전달인자 . 수식어 . 값

- 커스텀 디렉티브도 선언 가능
