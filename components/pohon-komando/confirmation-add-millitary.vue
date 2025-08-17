<template>
  <ModalContainerCrud :show="show" @close="closeModal">
    <div class="flex flex-col items-center text-center">
      <img src="/public/confirm.svg" alt="confirm-icon" class="h-10 w-10 sm:w-12 sm:h-12 mb-4"/>
      <h2 class="text-lg sm:text-xl font-semibold mb-4">{{ title }}</h2>
      <p class="mb-4 text-sm sm:text-base">
        {{ message }}
      </p>
    </div>

    <div class="flex justify-center mt-4">
      <button @click="confirmAction" class="text-sm sm:text-base w-full bg-[#095C37] text-white font-semibold px-2 py-2 sm:px-4 sm:py-2 rounded-md mr-2">
        Ya, Lanjutkan
      </button>
      <button @click="closeModal" class="text-sm sm:text-base w-full bg-white border-2 text-gray-800 font-semibold px-2 py-2 sm:px-4 sm:py-2 rounded-md ml-2">
        Batal
      </button>
    </div>
  </ModalContainerCrud>
</template>

<script>
export default {
  props: {
    show: Boolean,
    title: {
      type: String,
      default: 'Konfirmasi Tindakan'
    },
    message: {
      type: String,
      default: 'Apakah Anda yakin ingin melanjutkan tindakan ini?'
    }
  },
  methods: {
    closeModal() {
      this.$emit('close');
    },
    confirmAction() {
      this.$emit('confirmAction');
    },
  },
};
</script>
