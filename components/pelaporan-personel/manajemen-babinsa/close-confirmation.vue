<template>
  <div class="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
    <div class="bg-white rounded-lg shadow-lg w-11/12 sm:w-1/3 p-6">
      <div class="flex flex-col items-center">
        <img src="/public/alert.svg" alt="delete-icon" class="w-12 h-12 mb-4" />
        <p class="text-center mb-6">
          {{ message }}
        </p>
        <div class="flex space-x-4">
          <button
            @click="$emit('confirm')"
            class="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
          >
            Ya Batalkan
          </button>
          <button
            @click="$emit('cancel')"
            class="bg-white border rounded-md hover:bg-gray-100 text-gray-700 px-4 py-2"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    formType: {
      type: String,
      required: true,
    },
  },
  computed: {
    message() {
      if (this.formType === "Tambah Anggota") {
        return "Apakah Anda Yakin Ingin Membatalkan Tambah Anggota?";
      } else if (this.formType === "Edit Anggota") {
        return "Apakah Anda Yakin Ingin Membatalkan Edit Anggota?";
      }
      return "Apakah Anda Yakin?";
    },
  },
};
</script>