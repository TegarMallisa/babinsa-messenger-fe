<!-- Warning Component Has No Access -->
<template>
  <div
    v-if="isVisible"
    class="fixed inset-0 bg-gray-800 bg-opacity-50 flex items-center justify-center z-50"
  >
  <div class="bg-white p-6 rounded-lg shadow-lg w-full max-w-[320px] sm:max-w-[400px] text-center">
      <h3 class="sm:text-xl text-lg text-red-500 font-semibold mb-4">Tidak Memiliki Akses</h3>
      <p class="text-gray-700">Anda tidak memiliki akses untuk daerah militer ini</p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    isVisible: {
      type: Boolean,
      required: true,
    },
  },
  watch: {
    isVisible(newValue) {
      if (newValue) {
        setTimeout(() => {
          this.$emit('close');
        }, 2000);
      }
    },
  },
};
</script>
