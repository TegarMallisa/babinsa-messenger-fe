<template>
  <div
    v-if="isVisible"
    class="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50"
  >
    <div class="bg-white p-6 rounded-lg shadow-lg w-full max-w-[320px] sm:max-w-[400px] text-center">
      <h3 class="text-xl font-semibold mb-4">Desa Binaan</h3>
      <p class="text-gray-700">Tidak Ada Daerah Militer Dibawah Desa Binaan</p>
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
};
</script>
