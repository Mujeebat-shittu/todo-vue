<template>
  <div>
    <p v-if="loading">Loading...</p>
    <p v-else-if="error" class="text-red-500">{{ error }}</p>
    <div v-else>
      <h2 class="text-xl font-bold">{{ todo?.title }}</h2>
      <p>Status: {{ todo?.completed ? 'Completed' : 'Pending' }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'

interface Todo {
  id: number
  title: string
  completed: boolean
}

const route = useRoute()
const todo = ref<Todo | null>(null)
const loading = ref(true)
const error = ref('')

onMounted(async () => {
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/todos/${route.params.id}`)
    if (!res.ok) throw new Error('Failed to fetch todo')
    todo.value = await res.json()
  } catch (err: unknown) {
    if (err instanceof Error) error.value = err.message
    else error.value = String(err)
  } finally {
    loading.value = false
  }
})
</script>
