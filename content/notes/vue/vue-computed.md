---
title: "Vue Computed"
date: 2026-03-29
order: 9
series: Vue 3 기본 문법
tags: [Vue]
summary: "템플릿 로직을 깔끔하게 만드는 computed 속성과 메서드와의 차이"
source: notion
---

템플릿 문법 {{ }} 은 간단히 사용하면 매우 편리 하지만 템플릿 내 코드가 길어질경우 가독성이 떨어짐 

→ 그래서 사용하는 반응형 API 가 computed()임

```javascript
<template>
  <div>
    <h2>{{ teacher.name }}</h2>
    <p>강의가 있습니까?</p>

    <!-- <p>{{ teacher.name.length > 0 ? '있음' : '없음' }}</p> -->
    <p>{{ hasLecture }}</p>
    <p>{{ existLecture() }}</p>
    <button v-on:click="counter++">Counter: {{ counter }}</button>
    <h2> {{ fullName }}</h2>
  </div>
</template>

<script>
import { computed, reactive, ref } from 'vue';

export default {
  setup () {
    const teacher = reactive({
      name: "짐코딩",
      lectures: ['HTML/CSS', 'JavaScript','Vue3']

    })

    // 복잡한 코드를 computed()를 통해 간단히 처리가능, computed가 성능면에서 비용이 더 적음
    const hasLecture = computed(() => {
      return teacher.lectures.length > 0 ? '있음' : '없음'
    });

    // 메소드를 사용하여 정의할수도 있음
    const existLecture = () => {
      return teacher.lectures.length > 0 ? '있음' : '없음'
    }

    //ref()로 선언
    const counter =ref(0)

    const firstName = ref('홍');
    const lastName = ref('길동');

   //  const fullName = computed (() => firstName.value + ' ' + lastName.value);

    const fullName = computed ({
      get() {
        return firstName.value + ' ' + lastName.value;
      },
      set(value) {
        console.log(value);
      }
    });
    console.log(fullName.value);

    // 값을 변경하고 싶다면
    fullName.value = '짐코딩';  // computed value는 읽기전용, 쓰기를 하려면 getter와 setter를 적용해야함

    return {
      teacher,
      hasLecture,
      existLecture,
      counter,
      fullName
    };
  }
};
</script>

<style lang="scss" scoped>
</style>

```

⇒ computed는 안에서 계산된 값이 캐시되기 때문에 메소드로 선언해을 때 보다 성능면에서 비용이 더 적음

⇒ computed로 생성된 객체는 여러번 호출해도 한번만 출력이 됨 → 캐시에 보관하고 있다가 호출할 때 캐시된 데이터를 돌려줌

하지만, 메소드로 호출했을 땐 메소드가 실행될 때마다 메시지가 출력이 되기 때문에 성능면에서는 안좋음
