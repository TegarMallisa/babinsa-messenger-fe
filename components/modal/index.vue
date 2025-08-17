<template>
  <div v-if="show" class="fixed inset-0 flex items-center justify-center z-50 px-4 sm:px-6 lg:px-8 overflow-y-auto">
    <!-- Backdrop -->
    <div
      class="bg-gray-800 bg-opacity-75 transition-opacity fixed inset-0"
      @click="closeModal"
      aria-hidden="true"
    ></div>

    <!-- Modal Content -->
    <div class="bg-white rounded-lg shadow-lg overflow-hidden w-full max-w-md sm:max-w-lg lg:max-w-xl mx-auto z-50">
      <!-- Modal Header -->
      <div class="bg-card px-6 py-4 flex justify-between items-center">
        <h2 class="text-lg sm:text-xl font-semibold text-gray-900">{{ title }}</h2>
        <button @click="closeModal" class="text-gray-500 hover:text-gray-700">
          <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
          </svg>
        </button>
      </div>

      <!-- Modal Body -->
      <div class="px-4 max-h-[80vh] overflow-y-auto">
        <slot></slot>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    show: Boolean,
    title: {
      type: String,
    },
    errorMessage: {
      type: String,
      default: '',
    },
    isFormValid: {
      type: Boolean,
      default: true,
    },
  },
  methods: {
    closeModal() {
      this.$emit('close');
    },
    submit() {
      this.$emit('submit');
    },
  },
};
</script>

<style scoped>
/* Tambahkan gaya tambahan jika diperlukan */
</style>
