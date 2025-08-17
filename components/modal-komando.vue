<template>
  <ModalContainerCrud :show="showDetailUser" @close="closeModalDetail">
    <!-- Header Modal -->
    <div class="py-5 px-2 rounded-lg flex justify-between items-center">
      <h2 class="text-xl font-semibold text-gray-900">Detail Daerah Militer</h2>
      <button
        @click="closeModalDetail"
        class="text-gray-500 hover:text-gray-700"
      >
        <svg
          class="h-6 w-6"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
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
    <div class="relative mt-2">
      <div class="flex m-2">
        <span class="w-full md:w-1/2 text-l text-[#667085] text-left"
          >Daerah Militer</span
        >
        <span class="w-full md:w-1/2 text-l text-[#667085] text-left">{{
          detailData.satuanMiliter
        }}</span>
      </div>
      <hr />
      <div class="flex m-2">
        <span class="w-full md:w-1/2 text-l text-[#667085] text-left"
          >Komando Militer</span
        >
        <span class="w-full md:w-1/2 text-l text-[#667085] text-left">{{
          detailData.komandoMiliter
        }}</span>
      </div>
      <hr />

      <div class="flex m-2">
        <span class="w-full md:w-1/2 text-l text-[#667085] text-left"
          >Wilayah</span
        >
        <span class="w-full md:w-1/2 text-l text-[#667085] text-left">{{
          detailData.wilayahKerja
        }}</span>
      </div>
      <hr class="mb-3" />
    </div>

    <!-- Tombol Aksi -->
    <div class="py-4 flex flex-col items-stretch">
      <!-- Tombol + Daerah -->
      <button
        @click="handleAddRegion"
        class="mb-4 bg-gradient-to-tr from-[#095C37] to-[#099250] hover:from-[#095C37] hover:to-[#095C37] shadow-inner text-white font-semibold py-2 rounded-md"
      >
        <Icon name="heroicons:plus" class="h-5 w-5 text-white inline mr-2" />
        Daerah Militer
      </button>

      <!-- Tombol Hapus dan Edit -->
      <div class="flex justify-between">
        <button
          @click="handleDelete"
          class="w-full bg-[#D92D20] hover:bg-red-800 text-white font-semibold px-4 py-2 rounded-md mr-2 flex items-center justify-center"
        >
          <Icon name="heroicons:trash" class="h-5 w-5 text-white mr-2" />
          Hapus
        </button>
        <button
          @click="handleEdit"
          class="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold px-4 py-2 rounded-md ml-2 flex items-center justify-center"
        >
          <Icon name="heroicons:pencil" class="h-5 w-5 text-white mr-2" />
          Edit
        </button>
      </div>
    </div>
  </ModalContainerCrud>
</template>

<script>
export default {
  props: {
    showDetailUser: Boolean,
    detailData: {
      type: Object,
      default: () => ({
        satuanMiliter: "KSAD",
        komandoMiliter: "Tidak Memiliki Komando",
        wilayahKerja: "Yogyakarta",
      }),
    },
  },
  methods: {
    closeModalDetail() {
      this.$emit("close");
    },
    handleDelete() {
      this.$emit("delete");
    },
    handleEdit() {
      const daerahMiliterMapping = {
        KSAD: "Kepala Staf Angkatan Darat",
        KODAM: "Komando Daerah Militer",
        KOREM: "Komando Resort Militer",
      };
      const kataPertama = this.detailData.satuanMiliter.split(" ")[0];
      const daerahMiliter =
        daerahMiliterMapping[kataPertama] || this.detailData.satuanMiliter;

      this.$router.push({
        path: "/konfigurasi/tambah-wilayah",
        query: {
          judul: "Edit Daerah Militer",
          daerahMiliter: daerahMiliter,
          alias: this.detailData.satuanMiliter,
          wilayah1: "Yogyakarta",
          wilayah2: "Sleman",
        },
      });
    },
    handleAddRegion() {
      this.$router.push("/konfigurasi/tambah-wilayah");
    },
  },
};
</script>
