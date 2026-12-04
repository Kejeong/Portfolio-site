---
title: "Vue 반응형 기초"
date: 2026-03-29
order: 8
series: Vue 3 기본 문법
tags: [Vue]
summary: "ref와 reactive로 반응형 상태를 만드는 방법과 차이"
source: notion
---

- 반응형 상태 선언

reactive()

```javascript
<template>
  <div>
    <button v-on:click="state.count++">Click {{ state.count }}</button>
  </div>
</template>

<script>
import {reactive} from 'vue';

  export default {
    setup() {
      const state = reactive({
        count:0,
      });

      return {
        state
      };
    }
  }
</script>
```

이걸 메소드로 바꾸고 싶으면

```javascript
<template>
  <div>
    <button v-on:click="increment">Click {{ state.count }}</button>
  </div>
</template>

<script>
import {reactive} from 'vue';

  export default {
    setup() {
      const state = reactive({
        count:0,
      });

      const increment = () => {
        state.count++
      }

      return {
        state,
        increment
      };
    }
  }
</script>
```

- reactive 함수는 객체나 배열과 같은 레퍼런스 타입을 반응형 객체로 만들 수 있음

```javascript
export default {
  setup () {
    let message = reactive("Hello Vue!");
    const addMessage = () => {
      message = message + '!';
    }
    return {
      message,
      addMessage
    };
  }
};
```

⇒ 여기에서 message를 출력하면 값이 변하지 않음. message 자체는 원시적 (string 형태)

해당 message를 반응형으로 바꾸려면

```javascript
<template>
  <div>
    <p>{{ message.value }}</p>
    <button v-on:click="addMessage">add click</button>
  </div>
</template>

<script>
import { reactive } from 'vue';

export default {
  setup () {
    let message = reactive({. // 원시적인 형태로 선언한게 아니라 객체로 선언
      value: "Hello World"
    });
    const addMessage = () => {
      message.value = message.value + '!';
    }
    return {
      message,
      addMessage

    };
  }
};
</script>
```

⇒ reactive({}) 안에 속성값을 사용하여 출력 및 return

#### ref로 원시값 반응형 데이터 생성

1. reactive() 함수는 객체타입에만 동작 ⇒ 기본타입(number, string, boolean)을 반응형으로 만들고자하려면 ref 메소드 사용
1. ref 매서드는 변이가능한 객체를 반환 
1. value라는 하나의 속성만 가지고 있는데 이 value값은 ref()메서드에서 매개변수로 받은 값을 가짐

```javascript
const count = ref(0) // count가 여기서 객체 -> 이 객체 안에 value라는 하나의 속성만 포함
```

```javascript
<template>
  <div>
    <p>{{ message }}</p>
    <button v-on:click="addMessage">add click</button>
  </div>
</template>

<script>
import { ref } from 'vue';

export default {
  setup () {
    let message = ref('Hello Vue!');

    const addMessage = () => {
      message.value = message.value + '!';
    }
    return {
      message,
      addMessage
    };
  }
};
</script>
```

⇒ template에서 사용할때는 .value를 선언 안해줘도 됨

vue3 Composition API에서는 ref, reactive를 이용한 값과 그 변화를 추적하는 함수형태 로직을 의미

ref나 reactive로 만든 값이 변경이 되면 해당 갑슬 사용하는 곳이 모두 자동 업데이트가 됨

#### computed(), ref(), reactive() 함수는 언제 활용 ?

|   |   |   |   |
| --- | --- | --- | --- |
| `ref()` | **단일 값**(숫자, 문자열, boolean 등)을 반응형으로 만들기 | 카운터, 입력값, 토글 상태 등 | `.value`로 접근 |
| `reactive()` | **객체/배열** 전체를 반응형으로 만들기 | 사용자 정보, 설정 객체, 목록 데이터 등 | `.value` 없이 바로 속성 접근 |
| `computed()` | 기존 **반응형 데이터를 이용해 파생값**을 계산 | fullName, 필터링 목록, 합계 등 | 자동 캐싱(의존 데이터 바뀔 때만 재계산) |

- `ref` **vs** `reactive` → 저장하는 데이터 구조 차이
  - 원시값이면 `ref`, 객체/배열이면 `reactive` (원시값도 reactive로 만들 수 있지만 ref가 더 직관적)
- `computed` **vs ref/reactive** → 직접 저장하는 데이터냐, 아니면 다른 값에서 “계산된 값”이냐 차이
  - ref/reactive → 직접 상태 저장
  - computed → 다른 상태 기반 “파생값” 저장
