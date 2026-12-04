---
title: "Vue script setup"
date: 2026-03-29
order: 26
series: Vue 3 컴포넌트
tags: [Vue]
summary: "Composition API를 간결하게 쓰는 <script setup> 문법"
source: notion
---

싱글 파일 컴포넌트 내에서 컴포지션API를 사용하기 위한 static sugar

single file component + composition API 를 사용하는 경우, script setup 사용을 권장

```javascript
<script setup> // script에 setup속성만 명시
...
</script>

----------------기존에 썼던 방식
<template>
{{ msg }} 
</template>
<script>
export default (
setup () { // setup 함수에서 선언해주고 return 
}
return 
)
</script>
```

⇒ 원래는 컴포넌트를 등록하고 써줬어야 했지만

script setup 속성 사용시 바로 import로 가져올 수 있음

*script setup 속성 내에서만 사용이가능*

#### defineProps()

기존에 선언했던 props방식을 defineprops()로 변경 

#### defineEmits() 

#### defineExpose()

script setup을 사용하는 컴포넌트는 기본적으로 template refs 나 $parent 통신불가

→ 내부 데이터나 메소드를 명시적으로 나타내려면 defineExpose() 속성 사용

(부모에 있는 데이터를 가지고올 수 있음)

---

⇒ expose는 일반 script에서도 사용이 가능

setup(props, context) {

console.log(context.expose);

};

⇒ context 객체 안에는 non props속성, slot, emit, expose 가 있음

⇒ slot → useSlot() , attrs→ useAttrs()
