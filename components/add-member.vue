<template>
    <div class="fixed z-10 inset-0 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      <div class="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center">
        <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true"></div>
  
        <div class="bg-white rounded-lg overflow-hidden shadow-xl transform transition-all sm:w-full sm:max-w-md" style="width: 480px; height: 730px;">
          <div class="bg-gray-50 px-4 py-3 flex justify-between items-center">
            <h2 class="text-lg font-semibold text-gray-900" id="modal-title">Tambah Anggota</h2>
            <button @click="closeModal" class="text-gray-500 hover:text-gray-700">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
  
          <div class="px-4 py-3 sm:px-6" style="max-height: 610px; overflow-y: auto;">
            <div class="">
              <label class="block text-sm text-left font-medium text-gray-700">Upload Foto</label>
              <div class="flex items-center space-x-4">
                <!-- Preview Foto -->
                <img v-if="imagePreview" :src="imagePreview" alt="Preview" class="w-16 h-16 bg-gray-200 rounded-full flex-shrink-0">
                <!-- Input file untuk memilih gambar -->
                <input type="file" @change="previewImage" ref="fileInput" class="hidden">
                <button @click="$refs.fileInput.click()" class="text-sm font-medium text-blue-600 hover:text-blue-800">Pilih Foto</button>
                </div>
  
              <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">Pilih Wilayah Militer</label>
              <select class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">
                <!-- Dropdown Wilayah Militer -->
                <option value="wilayah1">Wilayah 1</option>
                <option value="wilayah2">Wilayah 2</option>
                <option value="wilayah3">Wilayah 3</option>
              </select>
  
              <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">Pilih Atasan</label>
              <select class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">
                <!-- Dropdown Atasan -->
                <option value="atasan1">Atasan 1</option>
                <option value="atasan2">Atasan 2</option>
                <option value="atasan3">Atasan 3</option>
              </select>
  
              <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">No. ID Personel</label>
              <input type="text" class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">
  
              <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">NIK</label>
              <input type="text" class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">
  
              <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">Nama Lengkap</label>
              <input type="text" class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">
  
              <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">Email</label>
              <input type="email" class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">
  
              <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">No. Handphone</label>
              <input type="text" class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">
  
              <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">Pilih Wilayah Militer</label>
              <select class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">
                <!-- Dropdown Wilayah Militer -->
                <option value="wilayah1">Wilayah 1</option>
                <option value="wilayah2">Wilayah 2</option>
                <option value="wilayah3">Wilayah 3</option>
              </select>
            </div>
          </div>
  
          <div class="bg-gray-50 px-4 py-3 sm:px-6 flex justify-end">
            <button @click="closeModal" class=" w-full mr-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border  rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-50">
              Cancel
            </button>
            <button class="w-full px-4 py-2 text-sm font-medium text-white bg-[#095C37] hover:bg-[#099250] border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-50">
              Simpan
            </button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        imagePreview: null
      };
    },
    methods: {
      closeModal() {
        // Method to close modal
      },
      previewImage(event) {
        const file = event.target.files[0];
        if (file && file.type.includes('image')) {
          const reader = new FileReader();
          reader.onload = (e) => {
            this.imagePreview = e.target.result;
          };
          reader.readAsDataURL(file);
        }
      }
    }
  }
</script>