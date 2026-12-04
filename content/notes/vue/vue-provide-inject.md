---
title: "Vue Provide / Inject"
date: 2026-03-29
order: 24
series: Vue 3 컴포넌트
tags: [Vue]
summary: "props를 여러 단계 거치지 않고 하위 컴포넌트에 데이터를 전달하는 provide/inject"
source: notion
---

부모 컴포넌트 → 자식 컴포넌트로 데이터를 전달할 때는 props를 사용

그러나 깊이가 클때는 ? 

#### Provide

⇒ setup() 함수 내부에서 provide함수를 사용해서 데이터를 전달

```javascript
import { provide } from 'vue';

export default {
  setup() {
    provide('message', 'hello!');
  },
};
```

`provide()` 함수는 두 개의 파라미터를 받음

- 첫 번째 파라미터는 **주입 키** : `문자열` 또는 `Symbol` . **주입 키**는 하위 컴포넌트에서 주입된 값을 조회하는 데 사용
- 두 번째 파라미터는 **제공된 값** : 값은 refs와 같은 반응성 데이터를 포함하여 모든 유형이 가능

ex) proviceInject.vue → Child → DeepChild

Child를 거치지 않고 DeepChild로 데이터 주입

#### Inject

상위 컴포넌트에서 제공한 데이터를 삽입하려면 하위 컴포넌트 setup() 함수 내부에서 inject() 함수를 사용

```javascript
export default {
  setup() {
    const message = inject('message');
    const appMessage = inject('appMessage');
    return {
      message,
      appMessage,
    };
  },
};
```

⇒ inject로 주입된 키가 사용이 되지 않을 때 두번째 인자로 기본값을 설정할 수 있음

const defaultMessage = inject('defaultMessage', 'default message');

- Provider/Inject를 반응형 데이터로 제공할 때는 가능한 모든 변경을 Provider 내부에서

⇒ 자식 컴포넌트에서 수정하지말고 상위 컴포넌트에서 수정 → 유지보수가 용이해짐
