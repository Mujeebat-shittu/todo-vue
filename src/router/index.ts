import { createRouter, createWebHistory } from 'vue-router'
import TodoList from '../components/TodoList.vue'
import TodoDetail from '../components/TodoDetail.vue'

const routes = [
  { path: '/', component: TodoList },
  { path: '/todos/:id', component: TodoDetail, props: true },
]

export default createRouter({
  history: createWebHistory(),
  routes,
})
