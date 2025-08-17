<template>
  <ModalContainerCrud :show="showDetailUser" @close="closeModalDetail">
    <div class="px-4 py-3 rounded-lg flex justify-between items-center">
      <h2 class="text-lg font-semibold text-gray-900">Detail Personel</h2>
      <button @click="closeModalDetail" class="text-gray-500 hover:text-gray-700">
        <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
            d="M6 18L18 6M6 6l12 12"
          ></path>
        </svg>
      </button>
    </div>
    
    <!-- Konten -->
    <div v-if="detailData" class="flex flex-col items-center">
      <img
      v-if="!imagePreview || imagePreview === '-'"
      src="/public/account.svg"
       alt="Profile Picture"
        class="h-[64px] w-[64px] bg-gray-200 rounded-full flex-shrink-0"
      />
      <img
      v-else
      :src="`/public/${item.file_name}`"
      alt="Profile Picture"
      class="h-[64px] w-[64px] bg-gray-200 rounded-full flex-shrink-0"
      />

      <div class="relative mt-2 w-full">
        <div class="m-2">
          <span class="text-xl font-bold">{{ detailData.name }}</span>
        </div>
        <div class="mb-6">
          <span class="text-l">ID Personel</span>
          &nbsp;
          <span class="text-l">{{ detailData.registry_number }}</span>
        </div>
        <div class="flex m-2">
          <span class="w-full md:w-1/2 text-l text-left">NIK</span>
          <span class="w-full md:w-1/2 text-l text-left">{{ detailData.nik }}</span>
        </div>
        <hr />
        <div class="flex m-2">
          <span class="w-full md:w-1/2 text-l text-left">Atasan</span>
          <span class="w-full md:w-1/2 text-l text-left">{{ detailData.atasan }}</span>
        </div>
        <hr />
        <div class="flex m-2">
          <span class="w-full md:w-1/2 text-l text-left">Daerah Militer</span>
          <span class="w-full md:w-1/2 text-l text-left break-all">{{ detailData.military_region_alias }}</span>
        </div>
        <hr />
        <div class="flex m-2">
          <span class="w-full md:w-1/2 text-l text-left">No. Handphone</span>
          <span class="w-full md:w-1/2 text-l text-left">{{ detailData.phone_number }}</span>
        </div>
        <hr />
        <div class="flex m-2">
          <span class="w-full md:w-1/2 text-l text-left">Email</span>
          <span class="w-full md:w-1/2 text-l text-left break-all">
            {{ detailData.email }}
          </span>
        </div>
        <hr />
        <div class="flex m-2">
          <span class="w-full md:w-1/2 text-l text-left">Role</span>
          <span class="w-full md:w-1/2 text-l text-left">{{ detailData.role_name }}</span>
        </div>
        <hr />
      </div>
    </div>

    <div v-else class="flex justify-center items-center">
      <p class="text-gray-600">Loading...</p>
    </div>

    <!-- Tombol Aksi -->
    <div v-if="detailData" class="flex justify-center mt-4">
      <button @click="handleDelete" class="w-full bg-red-600 text-white font-semibold px-4 py-2 rounded-md mr-2">
        <Icon name="heroicons:trash" class="h-5 w-5 text-white mr-2" />
        Hapus
      </button>
      <button @click="handleEdit" class="w-full bg-orange-500 text-white font-semibold px-4 py-2 rounded-md ml-2">
        <Icon name="heroicons:pencil" class="h-5 w-5 text-white mr-2" />
        Edit
      </button>
    </div>
  </ModalContainerCrud>
</template>

<script>
export default {
  props: {
    showDetailUser: {
      type: Boolean,
      required: true,
    },
    detailData: {
      type: Object,
      required: true,
    },
  },
  methods: {
    closeModalDetail() {
      this.$emit('close');
    },
    handleDelete() {
      this.$emit('delete');
      this.closeModalDetail();
    },
    handleEdit() {
      this.$emit('edit');
      this.closeModalDetail();
    },
  },
};
</script>
