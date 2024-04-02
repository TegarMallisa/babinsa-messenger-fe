<template>
  <div class="fixed inset-0 flex items-center justify-center bg-gray-800 bg-opacity-50">
    <div class="flex flex-col items-center bg-white rounded-lg" style="width: 400px; height: 172px;">
      <img src="/public/checklist.svg" alt="Success" class="p-5 items-center block"/>
      <span class="block text-center">{{ successMessage }}</span>
      <span class="block text-center">{{ successDescription }}</span>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    successMessage: {
      type: String,
      required: true
    },
    successDescription: {
      type: String,
      required: true
    }
  }
}
</script>
