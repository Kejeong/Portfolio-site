---
title: "Vue Non-Prop 속성"
date: 2026-03-29
order: 22
series: Vue 3 컴포넌트
tags: [Vue]
summary: "props나 emits로 선언하지 않은 속성이 전달되는 방식과 $attrs"
source: notion
---

Non-Prop속성은 props 또는 event에 명시적으로 선언되지 않은 속성 또는 이벤트 (class, sytle, id..)

- 속성상속

⇒ 컴포넌트가 단일 루트 요소로 구성되어 있으면 Non-Prop 속성은 루트 요소의 속성에 자동으로 추가된다.

- class, style 속성병합

⇒ 자식 컴포넌트 루트요소에 이미 class와 style 속성이 정의되어 있으면 부모로 받은 class와 style속성과 병합

- v-on 이벤트도 동일하게 상속

- 속성 상속 비활성화

컴포넌트가 자동으로 Non-Prop **속성**을 상속하지 않도록 하려면 컴포넌트의 `inheritAttrs: false` 옵션을 설정할 수 있음

```javascript
<script>
export default {
  inheritAttrs: false,
};
</script>
```

#### 컴포넌트 인스턴스의 attribute 객체를 활용해서 Non-Prop 속성 핸들링

`$attrs` 객체에는 컴포넌트에 선언되지 않은 모든 속성 `props`, `emits` (예: `class`, `style`, `v-on` 등)을 포함

몇 가지 참고 사항:

- `props`와 달리 **Non-Prop 속성**은 JavaScript에서 원래 대소문자를 유지하므로 `foo-bar`와 같은 속성은 `$attrs[’foo-bar’]`로 접근해야 함
- `@click`과 같은 `v-on`리스너는 `$attrs.onClick`과 같이 함수로 접근가능
