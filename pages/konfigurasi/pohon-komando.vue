<template>
  <div>

    <!-- address -->
    <Address :menu="'Konfigurasi'" :pathSubMenu="'/konfigurasi/pohon-komando'" :subMenu="'Pohon Komando'" />

    <!-- Judul Halaman -->
    <div class="mt-4  sm:flex sm:justify-between items-center">
      <!-- Bagian Judul -->
      <div class="mb-5">
        <span class="text-[30px] font-semibold">Pohon Komando</span>
      </div>

      <!-- Bagian Tombol -->
      <div class="mb-5">
        <button class="bg-card font-semibold p-2 pl-5 h-[44px] ext-[16px] rounded-lg border shadow mr-3"
          @click="downloadDataPohon">
          Download
          <Icon name="heroicons:chevron-down" class="h-5 w-5 mr-2 text-muted-foreground" />
        </button>

        <button @click="showModalForm()"
          class="bg-gradient-to-tr from-[#095C37] to-[#099250] hover:from-[#095C37] hover:to-[#095C37] shadow-inner text-white font-semibold p-2 pr-4 pl-4 h-[44px] ext-[16px] rounded-lg border ">
          <Icon name="heroicons:plus" class="h-5 w-5 text-white text-muted-foreground" />
          Komando
        </button>
      </div>
    </div>

    <!-- button -->
    <div class="bg-[#EAECF0] p-1 w-fit rounded-lg">
      <button :class="{ 'bg-card text-black': isDataKomandoActive, ' text-black': !isDataKomandoActive }"
        class="text-[16px] font-semibold h-[44px] w-[163px] rounded-lg border" @click="toggleButton('dataKomando')">
        Data Komando
      </button>
      <button :class="{ 'bg-card text-black': isPohonKomandoActive, ' text-black': !isPohonKomandoActive }"
        class="text-[16px] font-semibold h-[44px] w-[163px] rounded-lg border" @click="toggleButton('pohonKomando')">
        Pohon Komando
      </button>
    </div>

    <LazyPohon v-if="isPohonKomandoActive" :family="familyData" />
    <LazyPohonKomandoTabel v-if="isDataKomandoActive" />

    <!-- Modal Form -->
    <div v-if="showFormModal" class="fixed inset-0 overflow-y-auto flex items-center justify-center z-10">
      <!-- Latar belakang abu-abu -->
      <div class="bg-gray-200 bg-opacity-75 transition-opacity fixed inset-0 z-40" @click="closeModalForm"
        aria-hidden="true"></div>

      <!-- Konten modal -->
      <div class="bg-white rounded-lg max-w-md w-full text-center z-50">
        <div class="bg-gray-50 px-4 py-3 rounded-lg flex justify-between items-center">
          <h2 class="text-lg font-semibold text-gray-900" id="modal-title">Tambah Komando</h2>
          <button @click="closeModalForm" class="text-gray-500 hover:text-gray-700">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        <div class="block mt-4 pl-4 bg-red-300 p-2 mb-4 rounded-lg mr-4 ml-4" v-if="errorMessage">
          <span class="text-white text-[14px]">{{ errorMessage }}</span>
        </div>
        <div class="px-4 py-3 sm:px-6 max-h-[610px] w-full overflow-y-auto z-40">
          <div class="mb-10">
            <label class="block text-sm text-left font-medium text-gray-700 mb-2">Upload Foto</label>
            <div class="flex items-center space-x-4">
              <!-- Preview Foto -->
              <img v-if="!imagePreview || imagePreview == '' || imagePreview == '-'" src="/public/account.svg"
                alt="error" class="h-[64px] w-[64px] bg-gray-200 rounded-full flex-shrink-0">
              <img v-else="imagePreview != ''" :src="imagePreview" alt="error"
                class="h-[64px] w-[64px] bg-gray-200 rounded-full flex-shrink-0 border shadow-md">
              <input type="file" @change="previewImage" ref="fileInput" class="hidden">
              <button @click="$refs.fileInput.click()"
                class="text-sm h-[44px] w-[158px] text-[16px] border border-spacing-1 hover:bg-gray-100 rounded-lg shadow font-semibold">
                <Icon name="heroicons:cloud-arrow-up" class="h-5 w-5 text-black mr-3" />Upload Foto
              </button>
            </div>


            <label for="daerah-militer" class=" block text-left text-[14px] pb-2 pt-4">Pilih Satuan
              Militer</label>
            <div class="relative">
              <multiselect v-model="wilayah_militer" tag-placeholder="Pilih Satuan Militer"
                placeholder="Pilih Satuan Militer" label="wilayah" track-by="kode" :options="dropdownSatuanMiliter"
                :multiple="false" :taggable="true" @tag="addTag">
              </multiselect>
            </div>



            <label for="atasan" class="block text-left text-[14px] pb-2 pt-4">Pilih Atasan</label>
            <div class="relative">
              <multiselect v-model="atasan" tag-placeholder="Pilih Atasan" placeholder="Pilih Atasan" label="nama"
                track-by="id_wilayah_kerja" :options="dropdownAtasan" :multiple="false" :taggable="true" @tag="addTag">
              </multiselect>
            </div>

            <label for="jabatan" class=" block text-left text-[14px] pb-2 pt-4">Jabatan</label>
            <div class="relative">
              <multiselect v-model="jabatanForm" tag-placeholder="Pilih Jabatan" placeholder="Pilih Jabatan"
                :options="dropdownJabatan" :multiple="false" :taggable="true" @tag="addTag">
              </multiselect>
            </div>

            <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">Username</label>
            <input v-model="username" type="text" placeholder="Masukan Username"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">


            <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">No. ID Personel</label>
            <input v-model="personnelId" type="text" placeholder="Masukan NO. ID Personel"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">

            <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">NIK</label>
            <input v-model="nik" type="text" placeholder="Masukan NIK"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">

            <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">Nama Lengkap</label>
            <input v-model="fullName" type="text" placeholder="Masukan Nama Lengkap"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">

            <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">Email</label>
            <input v-model="email" type="email" placeholder="Masukan Email"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">

            <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">No. Handphone</label>
            <input v-model="phoneNumber" type="text" placeholder="Masukan No. Handphone"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">

            <label for="daerah-militer" class=" block text-left text-[14px] pb-2 pt-4">Pilih Wilayah Militer</label>
            <multiselect v-model="selectedWilayahMiliter" tag-placeholder="Pilih Wilayah Militer"
              placeholder="Cari Wilayah Militer" label="nama" track-by="id_wilayah_kerja"
              :options="dropdownWilayahMiliter" :multiple="true" :taggable="true" @tag="addTag">
            </multiselect>
          </div>
        </div>

        <div class="bg-gray-50 px-4 py-3 sm:px-6 flex justify-end rounded-lg z-20">
          <button @click="closeModalForm"
            class=" w-full mr-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border  rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-50">
            Cancel
          </button>
          <button @click="submitForm"
            class="w-full px-4 py-2 text-sm font-medium text-white bg-[#095C37] hover:bg-[#099250] border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-50">
            Simpan
          </button>
        </div>
      </div>
    </div>
    <!-- Modal Sukses -->
    <SuccessModal v-if="showSuccessModal" :successMessage="successMessage" :successDescription="successDescription" />
  </div>


</template>
<style src="vue-multiselect/dist/vue-multiselect.css"></style>
<script>

definePageMeta({
  middleware: ['auth']
});
import Multiselect from 'vue-multiselect'
export default {
  components: {
    Multiselect
  },
  data() {
    return {
      pohon: useDataFetch(),
      isDataKomandoActive: true,
      isPohonKomandoActive: false,
      familyData: [],

      dropdownSatuanMiliter: [],
      dropdownAtasan: [],
      dropdownWilayahMiliter: [],
      dropdownJabatan: [],
      showFormModal: false,

      wilayah_militer: [],
      selectedWilayahMiliter: [],
      atasan: [],

      imagePreview: "",
      personnelId: "",
      nik: "",
      fullName: "",
      email: "",
      phoneNumber: "",
      status: "",
      username: '',
      jabatanForm: "",
      errorMessage: "",

      successMessage: "",
      successDescription: "",
      showSuccessModal: false,

    };
  },
  async created() {
    await this.pohon.fetchJabatan()
    this.dropdownJabatan = this.pohon.dataJabatan.res.data

    await this.fetchStructurePohon()
  },
  async mounted() {
    await this.fetchStructurePohon()
  },
  watch: {
    async wilayah_militer(newVal) {
      this.dropatasan()
      this.dropwilayah()
    },
  },
  methods: {

    async satuanMiliter() {
      const { data, error } = await this.pohon.fetchDropdownSatuanMiliter()

      return data._rawValue.res.data
    },

    async fetchStructurePohon() {
      await this.pohon.fetchPohon()
      this.familyData = this.pohon.dataPohon.res.data
    },

    async dropatasan() {
      const { data, error } = await this.pohon.fetchDropdownAtasan(this.wilayah_militer.kode)
      this.dropdownAtasan = data._rawValue.res.data
      this.atasan = []
    },

    async dropwilayah() {
      const { data, error } = await this.pohon.fetchDropdownWilayahMiliter(this.wilayah_militer.kode)
      console.log("data drop", data._rawValue)
      if (data._rawValue != null) {
        this.dropdownWilayahMiliter = data._rawValue.res.wilayah_kerja;
        this.selectedWilayahMiliter = []
      }
    },

    async submitForm() {
      var wilayahKerja = [];
      if (this.selectedWilayahMiliter != []) {
        this.selectedWilayahMiliter.forEach(item => {
          wilayahKerja.push(item.id_wilayah_kerja);
        });
      }
      var reqBody = {
        noregis_personil: this.personnelId,
        nik: this.nik,
        nama: this.fullName,
        username: this.username,
        email: this.email,
        no_hp: this.phoneNumber,
        id_daerah_militer: this.wilayah_militer.kode ? this.wilayah_militer.kode : null,
        id_wilayah_kerja: wilayahKerja,
        id_atasan: this.atasan.id_personil ? this.atasan.id_personil : null,
        gambar: "-",
        jabatan: this.jabatanForm
      }

      const { data, error } = await this.pohon.registerPersonel(reqBody)
      console.log(data)
      console.log(error)
      if (data._rawValue) {
        this.closeModalForm()
        this.successMessage = "Berhasil Disimpan";
        this.successDescription = "Anda berhasil menyimpan data";
        this.showSuccessModal = true;
        await this.fetchStructurePohon()
        setTimeout(() => {
          this.showSuccessModal = false;
        }, 2000);
      } else {
        const key = error._key
        this.errorMessage = error._object[key].data.message
        setTimeout(() => {
          this.errorMessage = "";
        }, 1000);
      }
    },

    closeModalForm() {
      this.showFormModal = false;
    },

    async showModalForm() {
      console.log("Form Edit")
      this.dropdownSatuanMiliter = await this.satuanMiliter()
      this.showFormModal = true;
    },

    async toggleButton(buttonName) {
      // Setiap tombol diklik, atur variabel sesuai dengan nama tombol yang diklik
      if (buttonName === 'dataKomando') {
        this.isDataKomandoActive = true;
        this.isPohonKomandoActive = false;
      } else if (buttonName === 'pohonKomando') {
        await this.fetchStructurePohon()
        this.isDataKomandoActive = false;
        this.isPohonKomandoActive = true;
      }
    },
    async downloadDataPohon() {
      try {
        const { data, error } = await this.pohon.downloadDataPohon();
        const blob = await data._rawValue;
        const url = window.URL.createObjectURL(blob);

        // Membuat elemen <a> untuk memicu unduhan
        const a = document.createElement('a');
        a.href = url;
        a.download = 'personil_data'; // Nama file yang diunduh, Anda bisa mengubah sesuai kebutuhan
        document.body.appendChild(a);
        a.click();

        // Menghapus elemen <a> setelah unduhan selesai
        setTimeout(() => {
          document.body.removeChild(a);
          window.URL.revokeObjectURL(url);
        }, 0);

      } catch (error) {
        console.error('Error during file download:', error);
      }
    }
  }
};
</script>