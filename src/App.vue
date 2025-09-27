<template>
  <div class="min-h-screen bg-gray-100 flex items-center justify-center p-4">
    <div class="bg-white shadow-lg rounded-lg p-6 w-full max-w-md">
      <!-- App shell -->
      <h1 class="text-2xl font-bold mb-4 text-center">My Todos</h1>

      <!-- pages will load here -->
      <router-view />
    </div>
  </div>
</template>
