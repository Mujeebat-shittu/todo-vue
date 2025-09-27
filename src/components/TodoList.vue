<template>
  <div>
    <!-- Input -->
    <div class="flex gap-2 mb-4">
      <input
        v-model="newTodo"
        placeholder="Add a new todo"
        class="flex-1 border rounded px-2 py-1"
      />
      <button @click="addTodo" class="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600">
        Add
      </button>
    </div>

    <!-- Loading / error -->
    <div v-if="loading" class="text-gray-500 text-center">Loading todos...</div>
    <div v-if="error" class="text-red-500 text-center">{{ error }}</div>

    <!-- Todos -->
    <ul v-if="!loading && !error">
      <li
        v-for="todo in todos"
        :key="todo.id"
        class="flex items-center justify-between py-2 border-b last:border-none"
      >
        <span :class="{ 'line-through text-gray-400': todo.completed }">
          {{ todo.title }}
        </span>

        <!-- Go to detail page -->
        <router-link :to="`/todos/${todo.id}`" class="text-blue-500 underline"> View </router-link>

        <div class="flex gap-2">
          <button
            @click="toggleComplete(todo)"
            class="px-2 py-1 text-xs bg-green-500 text-white rounded hover:bg-green-600"
          >
            Toggle
          </button>
          <button
            @click="deleteTodo(todo.id)"
            class="px-2 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600"
          >
            Delete
          </button>
        </div>
      </li>
    </ul>

    <!-- Pagination -->
    <TodoPagination :totalPages="totalPages" :currentPage="currentPage" :onPageChange="fetchPage" />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import TodoPagination from '../components/TodoPagination.vue'

interface Todo {
  id: number
  title: string
  completed: boolean
}

const todos = ref<Todo[]>([])
const newTodo = ref('')
const loading = ref(true)
const error = ref('')

const currentPage = ref(1)
const totalPages = ref(1)
const PAGE_SIZE = 10
const API_URL = 'https://jsonplaceholder.typicode.com/todos'

const fetchPage = async (page: number) => {
  loading.value = true
  error.value = ''
  currentPage.value = page

  try {
    const res = await fetch(`${API_URL}?_limit=${PAGE_SIZE}&_page=${page}`)
    if (!res.ok) throw new Error('Failed to fetch todos')

    const data: Todo[] = await res.json()
    todos.value = data

    const totalItems = Number(res.headers.get('x-total-count') || '0')
    totalPages.value = Math.ceil(totalItems / PAGE_SIZE) || 1
  } catch (err: unknown) {
    if (err instanceof Error) error.value = err.message
    else error.value = String(err)
  } finally {
    loading.value = false
  }
}

const toggleComplete = (todo: Todo) => {
  todo.completed = !todo.completed
}

const addTodo = () => {
  if (newTodo.value.trim()) {
    todos.value.push({
      id: Date.now(),
      title: newTodo.value.trim(),
      completed: false,
    })
    newTodo.value = ''
  }
}

const deleteTodo = (id: number) => {
  todos.value = todos.value.filter((todo) => todo.id !== id)
}

onMounted(() => fetchPage(1))
</script>
