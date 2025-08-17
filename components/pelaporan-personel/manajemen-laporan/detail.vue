<template>
  <Modal :show="showDetail" title="Detail Laporan" @close="closeModalDetail">
    <div class="relative mt-2 m-3">
      <!-- Header dengan Gambar dan Informasi Penulis -->
      <div class="flex m-2 mb-6">
        <img
          v-if="!imagePreview"
          src="/public/account.svg"
          alt="Profile Image"
          class="h-16 w-16 bg-gray-200 rounded-full flex-shrink-0"
        />
        <img
          v-else
          :src="imagePreview"
          alt="Profile Image"
          class="h-16 w-16 bg-gray-200 rounded-full flex-shrink-0"
        />
        <div class="relative m-2 text-left">
          <div>
            <span class="sm:text-xl text-lg font-bold">{{ detailData.author_name }}</span>
          </div>
          <div>
            <span class="sm:text-lg text-base">{{ detailData.author_role_name }}</span>
          </div>
        </div>
      </div>

      <!-- Detail Laporan -->
      <div v-for="(value, label) in formattedDetailData" :key="label">
        <div class="flex m-2">
          <span class="w-full md:w-1/2 sm:text-base text-sm text-left font-semibold">{{ label }}</span>
          <span class="w-full md:w-1/2 sm:text-base text-sm text-left">{{ value }}</span>
        </div>
        <hr />
      </div>

      <!-- Details Section -->
      <div v-if="detailData.details && detailData.details.length" class="mt-4">
        <div v-for="(detail, index) in detailData.details" :key="index" class="mb-4">
          <div class="flex m-2">
            <span class="w-full md:w-1/2 sm:text-base text-sm mr-2 text-left font-semibold">
              {{ detail.name }}
            </span>
            <span class="w-full md:w-1/2 sm:text-base text-sm text-left">{{ detail.content_text }}</span>
          </div>
          <hr />

          <!--Children Content-->
          <div v-if="detail.children && detail.children.length">
            <div
              v-for="(child, childIndex) in detail.children"
              :key="childIndex"
              class="flex m-2 mt-5"
            >
              <span class="w-full md:w-1/2 sm:text-base text-sm mr-2 text-left font-semibold">
                {{ child.name }}
              </span>
              <span class="w-full md:w-1/2 sm:text-base text-sm text-left">{{ child.content_text }}</span>
            </div>
          </div>
          <hr />
        </div>
      </div>

      <!-- Lampiran -->
      <div class="flex m-2 mt-4">
        <span class="w-full md:w-1/2 text-lg text-left font-semibold">Lampiran</span>
      </div>
      <hr class="mb-6" />
      <div v-if="detailData.lampiran && detailData.lampiran.length" class="flex flex-wrap">
        <div v-for="(data, index) in detailData.lampiran" :key="index" class="m-2">
          <img :src="data" :alt="'Lampiran ' + (index + 1)" class="h-24 w-24 object-cover rounded" />
        </div>
      </div>
      <div v-else class="m-2 text-gray-500">Tidak ada lampiran.</div>
    </div>
  </Modal>
</template>

<script>
export default {
  props: {
    showDetail: {
      type: Boolean,
      required: true,
    },
    detailData: {
      type: Object,
      required: true,
    },
    imagePreview: {
      type: String,
      default: '',
    },
  },
  computed: {
    formattedDetailData() {
      const fieldsToDisplay = [
        { key: 'report_name', label: 'Judul Laporan' },
        // Ambil dari locations[0]
        { key: 'datetime_reported', label: 'Tanggal Laporan', fromLocation: true },
        { key: 'report_type_name', label: 'Tema Laporan' },
        { key: 'report_sub_type_name', label: 'Jenis Laporan' },
        { key: 'target_region_name', label: 'Kepada YTH-Komandan' },
        // Ambil dari locations[0]
        { key: 'location_description', label: 'Lokasi', fromLocation: true },
        { key: 'description', label: 'Deskripsi' },
      ];

      return fieldsToDisplay.reduce((acc, field) => {
        if (field.fromLocation) {
          if (
            this.detailData.locations &&
            this.detailData.locations.length > 0 &&
            this.detailData.locations[0][field.key]
          ) {
            acc[field.label] = this.detailData.locations[0][field.key];
          }
        } else {
          if (this.detailData[field.key]) {
            acc[field.label] = this.detailData[field.key];
          }
        }
        return acc;
      }, {});
    },
  },
  methods: {
    closeModalDetail() {
      this.$emit('close');
    },
  },
};
</script>
