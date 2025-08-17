<template>
  <ModalContainerCrud :show="show" @close="closeModal">
    <div class="flex flex-col items-center text-center">
      <img src="/public/alert.svg" alt="delete-icon" class="w-12 h-12 mb-4"/>
      <h2 class="text-xl font-semibold mb-4">{{ title }}</h2>
      <p class="mb-4">
        {{ message }}
      </p>
    </div>

    <div class="flex justify-center mt-4">
      <button @click="confirmDelete" class="w-full bg-red-600 text-white font-semibold px-4 py-2 rounded-md mr-2">
        Hapus
      </button>
      <button @click="closeModal" class="w-full bg-white border-2 text-gray-800 font-semibold px-4 py-2 rounded-md ml-2">
        Cancel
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
      default: 'Hapus Data'
    },
    message: {
      type: String,
      default: 'Apakah Anda yakin ingin menghapus item ini? Tindakan ini tidak dapat dibatalkan.'
    }
  },
  methods: {
    closeModal() {
      this.$emit('close');
    },
    confirmDelete() {
      this.$emit('confirmDelete');
    },
  },
};
</script>
