<script setup lang="ts">
import OnigiriForm from '../components/OnigiriForm.vue'
import { useOnigiriStore } from '../stores/onigiri'
import { useRouter } from 'vue-router'

const store = useOnigiriStore()
const router = useRouter()

const handleAdd = (payload: { name: string; description: string }) => {
  store.add(payload)
  router.push('/')
}
</script>

<template>
  <div class="min-h-screen bg-gray-100 p-6">
    <div class="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-6">
      <h1 class="text-2xl font-bold mb-4 text-gray-800">🍙 新規作成</h1>

      <RouterLink to="/" class="inline-block mb-6 text-blue-600 hover:underline">
        ← 一覧へ戻る
      </RouterLink>

      <OnigiriForm @add="handleAdd" />
    </div>
  </div>
</template>
