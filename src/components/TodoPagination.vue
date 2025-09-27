<!-- src/components/TodoPagination.vue -->
<template>
  <div class="flex items-center justify-center gap-4 mt-4">
    <button
      @click="prev"
      :disabled="props.currentPage === 1"
      class="px-4 py-2 bg-gray-700 text-gray-200 rounded disabled:opacity-50"
    >
      Previous
    </button>

    <span class="px-2 inline-block"> Page {{ props.currentPage }} of {{ props.totalPages }} </span>

    <button
      @click="next"
      :disabled="props.currentPage === props.totalPages"
      class="px-4 py-2 bg-gray-700 text-gray-200 rounded disabled:opacity-50"
    >
      Next
    </button>
  </div>
</template>

<script lang="ts" setup>
/* no imports needed for defineProps/defineEmits in <script setup> */
const props = defineProps<{
  totalPages: number
  currentPage: number
}>()

const emit = defineEmits<(e: 'page-change', page: number) => void>()

const prev = () => {
  if (props.currentPage > 1) emit('page-change', props.currentPage - 1)
}

const next = () => {
  if (props.currentPage < props.totalPages) emit('page-change', props.currentPage + 1)
}
</script>
