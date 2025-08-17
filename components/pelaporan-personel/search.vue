<template>
  <div class="relative">
    <input
      type="text"
      v-model="inputValue"
      placeholder="Search"
      class="border rounded-lg p-1 text-[16px] py-2 pl-8"
    />
    <div class="absolute top-0 left-2 flex items-center h-full text-gray-400">
      <Icon name="heroicons:magnifying-glass" class="h-5 w-5 mr-2 text-muted-foreground" />
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  searchTerm: String,
  // Hapus props searchFunction, karena kita tidak akan memanggilnya langsung di sini
  // searchFunction: Function
})
const emit = defineEmits(['update:searchTerm'])

// Data lokal untuk input pencarian
const inputValue = ref(props.searchTerm || '')

// Emit perubahan nilai input saat berubah
watch(inputValue, (newVal) => {
  emit('update:searchTerm', newVal)
})

// Sinkronisasi `inputValue` dengan `searchTerm` dari komponen induk
watch(
  () => props.searchTerm,
  (newVal) => {
    inputValue.value = newVal
  }
)
</script>
