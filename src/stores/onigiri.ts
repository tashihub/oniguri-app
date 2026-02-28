import { defineStore } from 'pinia'

export interface Onigiri {
  id: number
  name: string
  description: string
}

export const useOnigiriStore = defineStore('onigiri', {
  state: () => ({
    list: [
      { id: 1, name: '鮭', description: '王道の具材' },
      { id: 2, name: 'ツナマヨ', description: 'みんな大好き' },
    ] as Onigiri[],
  }),

  actions: {
    add(payload: { name: string; description: string }) {
      this.list.push({
        id: Date.now(),
        ...payload,
      })
    },

    remove(id: number) {
      this.list = this.list.filter((item) => item.id !== id)
    },
  },
})
