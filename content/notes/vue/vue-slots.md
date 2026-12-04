---
title: "Vue Slots"
date: 2026-03-29
order: 23
series: Vue 3 컴포넌트
tags: [Vue]
summary: "슬롯으로 자식 컴포넌트에 콘텐츠를 전달하는 방법"
source: notion
---

직접 커스텀한 컴포넌트에 콘텐츠를 전달

```javascript
<!-- FancyButton.vue -->
<template>
	<button class="fancy-btn">
		<slot></slot>  // slot 컴포넌트 배치
	</button>
</template>
```

```javascript
<FancyButton>
	<!-- 슬롯 콘텐츠 -->
	Click!!
</FancyButton>
```

#### Fallback Content

상위 컴포넌트에서 슬롯 콘텐츠가 제공되지 않을 때 슬롯에 대한 폴백을 지정할 수 있음

```javascript
<!-- FancyButton.vue -->
<template>
  <button class="btn">
    <slot>Default Click!!</slot>
  </button>
</template>
```

#### Named Slots

<slot> 요소에 이름을 부여하여 여러개의 <slot>을 정의할 수 있음

⇒ name 속성을 부여하여 특정 슬롯 콘텐츠가 렌더링 되어야 할 위치를 설정할 수 있음

```javascript
<!-- BaseCard.vue -->
<template>
  <article>
    <div>
      <slot name="header"></slot>
    </div>
    <div>
      <slot></slot>
    </div>
    <div">
      <slot name="footer"></slot>
    </div>
  </article>
</template>
```

name이 없는 <slot>의 이름은 암시적으로 default

```javascript
<!-- 부모 컴포넌트 사용 예시 -->
<template>
  <BaseCard>
    <template v-slot:header>제목</template>
    <template v-slot:default>안녕하세요</template>
		<template v-slot:footer>푸터</template>
  </BaseCard>
</template>
```

`name`이 부여된 `<slot>`에 콘텐츠를 전달하려면 `v-slot` 디렉티브를 사용하여 전달가능

 그리고 `v-slot:전달인자`를 사용하여 지정한 슬롯 콘텐츠에 전달

⇒ v-slot은 #으로 단축표현이 가능

- 슬롯 콘텐츠는 상위 컴포넌트에 정의되어 있어, 하위 컴포넌트 영역에는 접근할 수 없음
- Scoped Slots를 사용하여 자식 컴포넌트의 데이터에 접근할 수 있음

```javascript
<!-- MyComponent.vue -->
<template>
  <div>
    <slot :text="greetingMessage" :count="count"></slot>  // 자식컴포넌트에서 속성전달
  </div>
</template>
```
