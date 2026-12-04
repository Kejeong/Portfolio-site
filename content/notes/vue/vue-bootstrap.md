---
title: "Vue에 Bootstrap 설치"
date: 2026-03-29
order: 17
series: Vue 3 기본 문법
tags: [Vue]
summary: "Vue 3 프로젝트에 BootstrapVue를 설치하는 방법"
source: notion
---

```javascript
npm install bootstrap
```

```javascript
import 'bootstrap/dist/css/bootstrap.min.css'

import { createApp } from 'vue';
import App from './App.vue';

createApp(App).mount('#app');

import 'bootstrap/dist/js/bootstrap.js'; 
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
```

- Bootstrap Vue3 (현재 alpha version)
[Introduction | BootstrapVue 3](https://cdmoro.github.io/bootstrap-vue-3/getting-started/#why-bootstrapvue3)

- Vuetify3 (Titan Beta)

[The Vuetify roadmap — Vuetify](https://next.vuetifyjs.com/en/introduction/roadmap/)
