<script setup lang="ts">
import OnigiriList from '../components/OnigiriList.vue'
import { ref } from 'vue'
import { useOnigiriStore } from '../stores/onigiri'

const store = useOnigiriStore()
</script>

<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div class="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-6">
      <h1 class="text-2xl font-bold mb-4 text-gray-800">🍙 おにぎり一覧</h1>

      <RouterLink to="/create" class="inline-block mb-4 text-blue-600 hover:underline">
        新規作成へ
      </RouterLink>

      <OnigiriList :items="store.list" @remove="store.remove" />
    </div>
  </div>
</template>
