<script setup lang="ts">
import { ref } from 'vue'

const emit = defineEmits<{
  (e: 'add', payload: { name: string; description: string }): void
}>()

const name = ref('')
const description = ref('')

const submit = () => {
  if (!name.value) return

  emit('add', {
    name: name.value,
    description: description.value,
  })

  name.value = ''
  description.value = ''
}
</script>

<template>
  <div class="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md">
    <h2 class="text-xl font-bold mb-4 text-gray-800">新しい具材を追加</h2>

    <div class="mb-4">
      <label class="block text-sm font-medium text-gray-700 mb-1"> 具材名 </label>
      <input
        v-model="name"
        placeholder="例：明太子"
        class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>

    <div class="mb-4">
      <label class="block text-sm font-medium text-gray-700 mb-1"> 説明 </label>
      <input
        v-model="description"
        placeholder="ピリ辛で人気"
        class="w-full border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
    </div>

    <button
      @click="submit"
      class="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
    >
      追加する
    </button>
  </div>
</template>
