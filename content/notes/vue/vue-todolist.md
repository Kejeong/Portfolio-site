---
title: "Vue TodoList 실습"
date: 2026-03-29
order: 27
series: 실습
tags: [Vue]
summary: "Vite + Vue 3 + Tailwind CSS로 만든 TodoList 실습"
source: notion
---

```javascript
<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div class="max-w-md mx-auto mt-10 p-6 bg-white shadow-lg rounded-2xl">
      <h3 class="text-2xl font-bold text-black-600 mb-4">☑️ ToDoList</h3>
      
      <div class="flex justify-between items-center text-gray-500 text-sm mb-4">
        <div>
          전체: {{todos.length}} 개 / 남은 건: {{ remainingTodos }} 개
        </div>
        <div>
          {{ today }}
        </div>
      </div>

      <div class="flex gap-2 mb-4">
      <input v-model="newTodo" @keyup.enter="addTodo" placeholder="할 일을 입력하세요" class="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"></input> 
      <button @click="addTodo" class="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-gray-600 transition">추가</button>
      </div>
      
      <ul class="divide-y divide-gray-300">
        <li v-for="(todo, index) in todos" :key="index" class="flex items-center gap-2 px-3 py-2">
        <input type="checkbox" v-model="todo.done"></input>
          <span :class="{done: todo.done}" class="font-sans">{{ todo.text }} </span>
          <button @click="removeTodo(index)" class="ml-auto text-sm text-red-500 hover:underline">X</button>
        </li>
      </ul>

    </div>
  </div>
</template>

<script setup>
import {ref, computed} from "vue";

const newTodo = ref(""); 
const todos = ref([]); 

// 오늘 날짜
const today = new Date().toLocaleDateString("ko-KR", {
  year: "numeric",
  month: "long",
  day: "numeric"
});

// 남은 할 일 계산
const remainingTodos = computed(() => {
  return todos.value.filter(todo => !todo.done).length;
});

// Todo 추가
function addTodo() {
  if(newTodo.value.trim() == "") return; 

  todos.value.push({text: newTodo.value, done: false});
  newTodo.value="";
}

// Todo 삭제
function removeTodo(index) {
  todos.value.splice(index, 1);
}
</script>
<style scoped>
.done {
  text-decoration: line-through;
  color: #888;
}
</style>

```

- ref vs computed 차이 ?

⇒ ref는 값 자체를 반응형으로 변경할 때 사용

⇒ computed는 변경된 값으로 자동으로 계산을 해줌 (바인딩된 값이 변하지 않으면 재계산을 안함) 

주로 계산된 속성을 이용 할 때 사용

- ref vs reactive 차이 ? 

⇒ ref는 숫자, 문자열과 같은 단일 값을 사용할 때 (값에 대해 접근할 때 .value를 통해 접근 가능)

⇒ reactive는 객체, 배열 등 객체 전체를 직관적으로 다룸

- props와 emit의 차이 ? 

⇒ props는 부모 컴포넌트→ 자식 컴포넌트로 데이터를 전달할 때 사용, 자식 컴포넌트는 읽기 전용으로 데이터 접근 가능

```javascript
<!-- 부모 컴포넌트 -->
<TodoItem :todo="todo" />

<!-- 자식 컴포넌트 (TodoItem.vue) -->
<script setup>
const props = defineProps({
  todo: Object
})
</script>

<template>
  <div>
    {{ props.todo.text }}  // 읽기만 가능
  </div>
</template>
```

⇒ emit 은 자식 컴포넌트에서 부모 컴포넌트로 데이터를 전달할때 사용 ( 보통 상태가 변경이 될 때)

```javascript
<!-- 자식 컴포넌트 -->
<script setup>
const emit = defineEmits(["remove", "update"]);

function removeTodo() {
  emit("remove"); // 부모에게 삭제 요청 이벤트 전달
}

function updateTodo(newTodo) {
  emit("update", newTodo); // 부모에게 수정 완료 이벤트 전달
}
</script>

```

```javascript
<!-- 부모 컴포넌트 -->
<TodoItem 
  :todo="todo" 
  @remove="removeTodo(index)" 
  @update="updateTodo"
/>
```

- `@remove` → 부모의 `removeTodo` 함수 호출
- `@update` → 부모의 `updateTodo` 함수 호출, 인자로 자식에서 보낸 데이터 받음

⇒ Vue3 Composition API에서는 defineProps / defineEmits로 선언만 해주면 됨
