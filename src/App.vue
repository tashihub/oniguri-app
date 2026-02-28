<script setup lang="ts">
import { ref } from 'vue'
import OnigiriForm from './components/OnigiriForm.vue'
import OnigiriList from './components/OnigiriList.vue'

interface Onigiri {
  id: number
  name: string
  description: string
}

const onigiriList = ref<Onigiri[]>([
  { id: 1, name: '鮭', description: '王道の具材' },
  { id: 2, name: 'ツナマヨ', description: 'みんな大好き' },
])

const addOnigiri = (payload: { name: string; description: string }) => {
  onigiriList.value.push({
    id: Date.now(),
    ...payload,
  })
}

const removeOnigiri = (id: number) => {
  onigiriList.value = onigiriList.value.filter((item) => item.id !== id)
}
</script>

<template>
  <RouterView />
</template>
