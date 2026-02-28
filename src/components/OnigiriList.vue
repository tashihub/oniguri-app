<script setup lang="ts">
interface Onigiri {
  id: number
  name: string
  description: string
}

const props = defineProps<{
  items: Onigiri[]
}>()

const emit = defineEmits<{
  (e: 'remove', id: number): void
}>()
</script>

<template>
  <ul>
    <li
      v-for="item in items"
      :key="item.id"
      class="border rounded-lg p-4 mb-3 shadow-sm hover:shadow-md transition"
    >
      <h3 class="font-semibold text-lg text-gray-800">
        {{ item.name }}
      </h3>

      <p class="text-gray-600 mb-2">
        {{ item.description }}
      </p>

      <button
        @click="$emit('remove', item.id)"
        class="mt-2 inline-block bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600 active:scale-95 transition"
      >
        削除
      </button>
    </li>
  </ul>
</template>
