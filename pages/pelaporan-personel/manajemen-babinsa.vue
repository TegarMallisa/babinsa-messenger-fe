<template>
  <div>
    <!-- Address -->
    <Address :menu="'Pelaporan Personel'" :pathSubMenu="'/pelaporan-personel/manajemen-babinsa'"
      :subMenu="'Manajemen Babinsa'" />

    <!-- Judul Halaman -->
    <div class="mt-4  sm:flex sm:justify-between items-center">
      <!-- Bagian Judul -->
      <div class="mb-5">
        <span class="text-[30px] font-semibold">Manajemen Babinsa</span>
      </div>

      <!-- Bagian Tombol -->
      <div class="mb-5">
        <button class="bg-white font-semibold p-2 pl-5 h-[44px] ext-[16px] rounded-lg border shadow mr-3">
          Download
          <Icon name="heroicons:chevron-down" class="h-5 w-5 mr-2 text-muted-foreground" />
        </button>

        <button @click="showModalForm(item, submitFormAdd, 'Tambah Anggota')"
          class="bg-gradient-to-tr from-[#095C37] to-[#099250] hover:from-[#095C37] hover:to-[#095C37] shadow-inner text-white font-semibold p-2 pr-4 pl-4 h-[44px] ext-[16px] rounded-lg border ">
          <Icon name="heroicons:plus" class="h-5 w-5 text-white text-muted-foreground" />
          Akun
        </button>
      </div>
    </div>

    <!-- Filter -->
    <div class="rounded-lg border bg-card p-5">
      <span class="text-[14px] text-red-600" v-if="filteredData">{{ msgFilter }}</span>
      <div class="flex items-center justify-center">
        <div class="flex flex-wrap items-center justify-between w-full">
          <!-- Input 1: Periode Laporan -->
          <div class="w-full md:w-1/5 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="periode-laporan" class="block text-[14px] mb-1">Periode Laporan</label>
            <DatePicker v-model="date" />
          </div>

          <!-- Input 2: Daerah Militer -->
          <div class="w-full md:w-1/5 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="daerah-militer" class="block text-[14px] mb-1">Daerah Militer</label>
            <div class="relative">
              <select id="daerah-militer" v-model="filterDaerahMiliter"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Daerah Militer</option>
                <option v-for="(item, index) in daerahMiliter" :key="index">{{ item.daerah_militer }}</option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon name="heroicons:chevron-down" class="h-5 w-5 text-black" />
              </div>
            </div>
          </div>

          <!-- Input 3: Jabatan -->
          <div class="w-full md:w-1/5 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="Jabatan" class="block text-[14px] mb-1">Jenis Jabatan</label>
            <div class="relative">
              <select id="Jabatan" v-model="filterJabatan"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Jabatan</option>
                <option v-for="(item, index) in jabatan" :key="index">{{ item }}</option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon name="heroicons:chevron-down" class="h-5 w-5 text-black" />
              </div>
            </div>
          </div>



          <div class="mb-4 mt-7 md:mb-0 ">
            <button @click="filteredData"
              class="mr-2 bg-gradient-to-tr from-[#095C37] to-[#099250] hover:from-[#095C37] hover:to-[#095C37] shadow-inner text-white py-2 px-4 h-[44px] text-[16px] rounded-lg ml-auto">Tampilkan</button>
            <button @click="clearFilter" v-if="buttonClearFilter"
              class="bg-red-500 hover:bg-red-800 shadow-inner text-white py-2 px-4 h-[44px] text-[16px] rounded-lg ml-auto">Clear</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Konten -->
    <div class="rounded-lg border  bg-card mt-5">
      <!-- Judul Tabel -->
      <div class="sm:flex sm:items-center p-5 pb-1">
        <div class="mb-4">
          <span class="font-semibold text-[18px] pr-3">Daftar Anggota</span>
          <span class="bg-green-100 p-1 text-green-900 rounded-xl text-[12px]">{{ data.length }} Akun</span>
        </div>
        <div class="relative ml-auto mb-4">
          <input type="text" v-model="searchTerm" placeholder="Search"
            class="border rounded-lg p-1 text-[16px] py-2 pl-8">
          <div class="absolute top-0 left-2 flex items-center h-full text-gray-400">
            <Icon name="heroicons:magnifying-glass" class="h-5 w-5 mr-2 text-muted-foreground" />
          </div>
        </div>
      </div>

      <!-- Tabel -->
      <div class="pt-1 overflow-auto">
        <table class="min-w-full divide-y bg-white">
          <thead class="bg-gray-50">
            <tr>
              <th scope="col" class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider">No</th>
              <th scope="col" class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider">Akun
                Personel
              </th>
              <th scope="col" class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider">Jabatan
              </th>
              <th scope="col" class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider">Daerah
                Militer</th>
              <th scope="col" class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider">Atasan
              </th>
              <th scope="col" class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider">Tanggal
                Dibuat</th>
              <th scope="col" class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider">Status
              </th>
              <th scope="col" class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider"></th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="(item, index) in paginatedData" :key="index">
              <td class="px-6 py-4 text-[14px] whitespace-nowrap">{{ (currentPage - 1) * pageSize + index + 1 }}</td>
              <td class="flex px-6 py-4 whitespace-nowrap overflow-hidden overflow-ellipsis">
                <img v-if="!item.gambar" src="/public/account.svg" alt="error"
                  class="h-[40px] w-[40px] mr-3 rounded-full">
                <img v-if="item.gambar" :src="item.gambar" alt="error" class="h-[40px] w-[40px] mr-3 rounded-full">
                <div class="flex flex-col pl-2">
                  <span class="text-[14px] font-bold ">{{ item.nama }}</span>
                  <span class="text-[14px]">{{ item.noregis_personil }}</span>
                </div>

              </td>
              <td class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]">{{
                item.jabatan }}
              </td>
              <td class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]">{{
                item.Daerah_militer }}</td>
              <td class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]">{{
                item.atasan }}</td>
              <td class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]">{{
                item.tgl_dibuat }}</td>
              <td class="px-6 py-4 whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]">
                <span
                  :class="{ 'bg-green-100 text-green-900': item.status === 'Aktif', 'bg-red-100 text-red-900': item.status == 'Tidak Aktif' }"
                  class="p-1 pl-3 pr-3 rounded-xl text-[12px]">
                  {{ item.status }}
                </span>
              </td>
              <td class="flex justify-end px-5 py-4 whitespace-nowrap">
                <button @click="showModalDelete(item)" class="">
                  <Icon name="heroicons:trash" class="h-5 w-5 text-muted-foreground text-red-600 hover:text-red-900" />
                </button>
                <button @click="showModalForm(item.id_personil, submitFormEdit, 'Edit Anggota')" class="ml-5">
                  <Icon name="heroicons:pencil"
                    class="h-5 w-5 text-muted-foreground text-orange-600 hover:text-orange-900" />
                </button>
                <button @click="showModalDetail(item)" class=" ml-5">
                  <Icon name="heroicons:eye" class="h-5 w-5 text-muted-foreground text-blue-400 hover:text-blue-900" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>

      </div>

      <!-- Data Kosong -->
      <div class="flex justify-center w-full text-gray-600">
        <span v-if="!paginatedData.length" class="text-[14px] text-center">Data tidak ditemukan</span>
      </div>

      <!-- Pagination -->
      <div class="flex justify-between p-4">
        <button @click="prevPage" :disabled="currentPage === 1"
          class="bg-white border h-[36px] w-[114px] text-[14px] border-gray-300 hover:bg-gray-300 px-3 py-1 rounded-md mr-2">
          <Icon name="heroicons:arrow-left" class="h-5 w-5 text-muted-foreground" />
          Previous
        </button>
        <div>
          <span v-for="page in totalPages" :key="page" class="mr-2"
            :class="{ 'bg-green-100 text-[14px] rounded p-1 text-green-800': currentPage === page }"
            @click="changePage(page)">{{
              page }}</span>
        </div>
        <div>
          <button @click="nextPage" :disabled="currentPage * pageSize >= data.length"
            class="bg-white border h-[36px] w-[88px] text-[14px] border-gray-300 hover:bg-gray-300 px-3 py-1 rounded-md">
            Next
            <Icon name="heroicons:arrow-right" class="h-5 w-5 text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Delete -->
    <div v-if="showDeleteModal" class="fixed inset-0 overflow-y-auto flex items-center justify-center z-50">
      <div class="bg-gray-200 bg-opacity-75 transition-opacity fixed inset-0 z-40" @click="closeModal"
        aria-hidden="true">
      </div>


      <div class="flex item-center z-50"> <!-- Pastikan z-index lebih tinggi dari lapisan abu-abu -->
        <div class="bg-white rounded-lg p-8 max-w-md w-full text-center">
          <div class="flex justify-center mb-4">
            <img src="/public/alert.svg" alt="delete-icon">
          </div>
          <h2 class="text-xl font-semibold mb-4">Hapus Anggota</h2>
          <p class="mb-4">Apakah Anda yakin ingin menghapus anggota ini? Tindakan ini tidak dapat dibatalkan.</p>
          <div class="flex justify-center">
            <button @click="deleteConfirmed"
              class="w-full bg-red-600 text-white font-semibold px-4 py-2 rounded-md mr-2">Hapus</button>
            <button @click="closeModal"
              class="w-full bg-white border-2 text-gray-800 font-semibold px-4 py-2 rounded-md ml-2">Cancel</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Form -->
    <div v-if="showFormModal" class="fixed inset-0 overflow-y-auto flex items-center justify-center z-50">
      <!-- Latar belakang abu-abu -->
      <div class="bg-gray-200 bg-opacity-75 transition-opacity fixed inset-0 z-40" @click="closeModalForm"
        aria-hidden="true"></div>

      <!-- Konten modal -->
      <div class="bg-white rounded-lg max-w-md w-full text-center z-50">
        <div class="bg-gray-50 px-4 py-3 rounded-lg flex justify-between items-center">
          <h2 class="text-lg font-semibold text-gray-900" id="modal-title">{{ formType }}</h2>
          <button @click="closeModalForm" class="text-gray-500 hover:text-gray-700">
            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
            </svg>
          </button>
        </div>
        <div class="px-4 py-3 sm:px-6 max-h-[610px] w-full overflow-y-auto">
          <div class="">
            <label class="block text-sm text-left font-medium text-gray-700">Upload Foto</label>
            <div class="flex items-center space-x-4">
              <!-- Preview Foto -->
              <img v-if="!imagePreview" src="/public/account.svg" alt="error"
                class="h-16 w-16 bg-gray-200 rounded-full flex-shrink-0">
              <img v-if="imagePreview" :src="imagePreview" alt="error"
                class="h-16 w-16 bg-gray-200 rounded-full flex-shrink-0">
              <!-- Input file untuk memilih gambar -->
              <input type="file" @change="previewImage" ref="fileInput" class="hidden">
              <button @click="$refs.fileInput.click()"
                class="text-sm font-medium text-blue-600 hover:text-blue-800">Pilih Foto</button>
            </div>

            <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">Pilih Wilayah Militer</label>
            <select v-model="selectedMilitaryRegion"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">
              <!-- Dropdown Wilayah Militer -->
              <option value="wilayah1">Wilayah 1</option>
              <option value="wilayah2">Wilayah 2</option>
              <option value="wilayah3">Wilayah 3</option>
            </select>

            <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">Pilih Atasan</label>
            <select v-model="selectedSuperior"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">
              <!-- Dropdown Atasan -->
              <option value="atasan1">Atasan 1</option>
              <option value="atasan2">Atasan 2</option>
              <option value="atasan3">Atasan 3</option>
            </select>

            <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">No. ID Personel</label>
            <input v-model="personnelId" type="text"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">

            <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">NIK</label>
            <input v-model="nik" type="text"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">

            <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">Nama Lengkap</label>
            <input v-model="fullName" type="text"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">

            <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">Email</label>
            <input v-model="email" type="email"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">

            <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">No. Handphone</label>
            <input v-model="phoneNumber" type="text"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">

            <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">Pilih Wilayah Militer</label>
            <select v-model="selectedMilitaryRegion"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2">
              <!-- Dropdown Wilayah Militer -->
              <option value="wilayah1">Wilayah 1</option>
              <option value="wilayah2">Wilayah 2</option>
              <option value="wilayah3">Wilayah 3</option>
            </select>
          </div>
        </div>

        <div class="bg-gray-50 px-4 py-3 sm:px-6 flex justify-end rounded-lg">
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

    <!-- Modal Detail -->
    <div v-if="showDetailUser" class="fixed inset-0 overflow-y-auto flex items-center justify-center z-50">
      <div class="bg-gray-200 bg-opacity-75 transition-opacity fixed inset-0 z-40" @click="closeModalDetail"
        aria-hidden="true">
      </div>


      <div class="flex item-center z-50 md:w-[400px]">
        <div class="bg-white rounded-lg p-4 max-w-md w-full text-center">
          <div class="bg-gray-50 px-4 py-3 rounded-lg flex justify-between items-center">
            <h2 class="text-lg font-semibold text-gray-900" id="modal-title">Detail Akun</h2>
            <button @click="closeModalDetail" class="text-gray-500 hover:text-gray-700">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>

          <div class="m-4">
            <div class="flex justify-center items-center">
              <img v-if="!imagePreview" src="/public/account.svg" alt="error"
                class="h-16 w-16 bg-gray-200 rounded-full flex-shrink-0">
              <img v-if="imagePreview" :src="imagePreview" alt="error"
                class="h-16 w-16 bg-gray-200 rounded-full flex-shrink-0">
            </div>
            <div class="relative mt-2">
              <div class="m-2">
                <span class="text-xl font-bold">Name</span>
              </div>
              <div class="mb-6">
                <span class="text-l">IDPersonel</span>
                &nbsp;
                <span class="text-l">57654321</span>
              </div>
              <div class="flex m-2">
                <span class="w-full md:w-1/2 text-l text-left">NIK</span>
                <span class="w-full md:w-1/2 text-l text-left">5457005556001</span>
              </div>
              <hr>
              <div class="flex m-2">
                <span class="w-full md:w-1/2 text-l text-left">Atasan</span>
                <span class="w-full md:w-1/2 text-l text-left">Tidak Memiliki Atasan</span>
              </div>
              <hr>
              <div class="flex m-2">
                <span class="w-full md:w-1/2 text-l text-left">Wilayah Kerja</span>
                <span class="w-full md:w-1/2 text-l text-left">Sumatra Utara</span>
              </div>
              <hr>
              <div class="flex m-2">
                <span class="w-full md:w-1/2 text-l text-left">No.Handphone</span>
                <span class="w-full md:w-1/2 text-l text-left">08214675641</span>
              </div>
              <hr>
              <div class="flex m-2">
                <span class="w-full md:w-1/2 text-l text-left">Email</span>
                <span class="w-full md:w-1/2 text-l text-left">example@example.com</span>
              </div>
              <hr class="mb-6">
            </div>
          </div>


          <div class="flex justify-center">
            <button @click="showModalDelete(itemToShow)"
              class="w-full bg-red-600 text-white font-semibold px-4 py-2 rounded-md mr-2">
              <Icon name="heroicons:trash" class="h-5 w-5 text-muted-foreground text-white" />
              Hapus
            </button>
            <button @click="showModalForm(itemToShow.id_personil, submitFormEdit, 'Edit Anggota')"
              class="w-full bg-orange-500 text-white font-semibold px-4 py-2 rounded-md ml-2">
              <Icon name="heroicons:pencil" class="h-5 w-5 text-muted-foreground text-white" />
              Edit
            </button>
          </div>
        </div>
      </div>
    </div>
    <!-- Modal Sukses -->
    <SuccessModal v-if="showSuccessModal" :successMessage="successMessage" :successDescription="successDescription" />
  </div>
</template>

<script>
definePageMeta({
  middleware: ['auth']
});
export default {
  data() {
    return {
      buttonClearFilter: false,
      msgFilter: "",
      filterDaerahMiliter: "Pilih Daerah Militer",
      filterJabatan: "Pilih Jabatan",
      date: [],
      personel: useDataFetch(),
      imagePreview: null,
      showDeleteModal: false,
      itemToDelete: null,
      itemToShow: null,
      showFormModal: false,
      showDetailUser: false,
      showSuccessModal: false,
      submitForm: null,
      formType: "",
      successMessage: "",
      successDescription: "",
      selectedMilitaryRegion: '',
      selectedSuperior: '',
      personnelId: '',
      nik: '',
      fullName: '',
      email: '',
      phoneNumber: '',
      data: [],
      dataOriginal: [],
      jabatan: [],
      daerahMiliter: [],
      currentPage: 1,
      pageSize: 5,
      searchTerm: ''
    }
  },
  async created() {
    // Memanggil API

    await this.personel.fetchJabatan()
    this.jabatan = this.personel.dataJabatan.data

    await this.personel.fetchDaerahMiliter()
    this.daerahMiliter = this.personel.dataDaerahMiliter.data

    this.data = await this.fetchDataPersonel()

  },

  computed: {
    searchData() {
      return this.data.filter(item => {
        return item.nama.toLowerCase().includes(this.searchTerm.toLowerCase());
      });
    },
    paginatedData() {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      return this.searchData.slice(startIndex, endIndex);
    },
    totalPages() {
      return Math.ceil(this.searchData.length / this.pageSize);
    }
  },
  methods: {
    async fetchDataPersonel() {
      await this.personel.fetchPersonel()
      this.dataOriginal = this.personel.dataPersonel.data
      return this.dataOriginal
    },
    cariLevel(daerahMiliter) {
      // Cari level berdasarkan daerah militer yang diinputkan
      const inputDaerahMiliter = daerahMiliter.toUpperCase();
      const data = this.daerahMiliter.find(item => item.daerah_militer.toUpperCase() === inputDaerahMiliter);
      if (data) {
        return data.level;
      } else {
        return '';
      }
    },

    clearFilter() {
      this.filterDaerahMiliter = "Pilih Daerah Militer",
        this.filterJabatan = "Pilih Jabatan",
        this.date = [],
        this.data = this.dataOriginal
      this.buttonClearFilter = false
    },
    async filteredData() {
      if (this.filterJabatan == "Pilih Jabatan" && this.filterDaerahMiliter == "Pilih Daerah Militer" && this.date.length == 0) {
        console.log("Kosong")
        this.msgFilter = "pilih salah satu filter";
        setTimeout(() => {
          this.msgFilter = "";
        }, 1000);
      } else {
        var jabatan = ""
        var daerahMiliter = ""
        var startDate = formattedDate(this.date)[0]
        var endDate = formattedDate(this.date)[1]
        if (this.filterDaerahMiliter != "Pilih Daerah Militer") {
          daerahMiliter = this.cariLevel(this.filterDaerahMiliter)
        }
        if (this.filterJabatan != "Pilih Jabatan") {
          jabatan = this.filterJabatan
        }
        var reqBody = {
          startDate: startDate,
          endDate: endDate,
          levelDaerahMiliter: daerahMiliter,
          jabatan: jabatan,
        }
        const { data } = await this.personel.fetchFilterPersonel(reqBody)

        this.data = data.value.data

        this.buttonClearFilter = true
      }

    },

    resetPage() {
      this.currentPage = 1;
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
    },


    // Metode untuk menampilkan modal
    showModalDelete(item) {
      this.showDetailUser = false;
      this.itemToDelete = item; // Simpan item yang akan dihapus
      this.showDeleteModal = true; // Tampilkan modal

    },
    // Metode untuk menutup modal
    closeModal() {
      this.showDeleteModal = false; // Sembunyikan modal
      this.itemToDelete = null; // Reset item yang akan dihapus
    },
    // Metode untuk mengkonfirmasi penghapusan
    deleteConfirmed() {
      if (this.itemToDelete) {
        const index = this.data.indexOf(this.itemToDelete);
        if (index !== -1) {
          this.data.splice(index, 1); // Hapus item dari data
          this.closeModal(); // Tutup modal setelah penghapusan
          // Setelah penghapusan berhasil, tampilkan modal sukses
          this.successMessage = "Berhasil Dihapus";
          this.successDescription = "Anda berhasil menghapus anggota";
          this.showSuccessModal = true;
          setTimeout(() => {
            this.showSuccessModal = false;
          }, 2000);
        }
      }
    },

    nextPage() {
      this.currentPage++;
    },
    prevPage() {
      this.currentPage--;
    },
    showModalForm(item, submitForm, formType) {
      this.submitForm = submitForm;
      this.formType = formType;
      this.itemToShow = item;
      this.showDetailUser = false;
      this.showFormModal = true;
    },
    closeModalForm() {
      this.showFormModal = false;
    },
    handleFileChange(event) {
      this.foto = event.target.files[0];
    },
    submitFormEdit() {
      // Lakukan sesuatu dengan data yang telah diisi dan foto yang diunggah
      console.log('Nilai Wilayah Militer:', this.selectedMilitaryRegion);
      console.log('Nilai Atasan:', this.selectedSuperior);
      console.log('No. ID Personel:', this.personnelId);
      console.log('NIK:', this.nik);
      console.log('Nama Lengkap:', this.fullName);
      console.log('Email:', this.email);
      console.log('No. Handphone:', this.phoneNumber);
      this.closeModalForm()
      // Setelah ini, Anda dapat menambahkan logika untuk mengirimkan data ke server, dll.
      // Kemudian, Anda dapat menutup modal dengan memanggil this.closeModal()
      this.successMessage = "Berhasil Disimpan";
      this.successDescription = "Anda berhasil memperbarui data";
      this.showSuccessModal = true;
      setTimeout(() => {
        this.showSuccessModal = false;
      }, 2000);
    },
    submitFormAdd() {
      // Lakukan sesuatu dengan data yang telah diisi dan foto yang diunggah
      console.log('Nilai Wilayah Militer:', this.selectedMilitaryRegion);
      console.log('Nilai Atasan:', this.selectedSuperior);
      console.log('No. ID Personel:', this.personnelId);
      console.log('NIK:', this.nik);
      console.log('Nama Lengkap:', this.fullName);
      console.log('Email:', this.email);
      console.log('No. Handphone:', this.phoneNumber);
      this.closeModalForm()
      // Setelah ini, Anda dapat menambahkan logika untuk mengirimkan data ke server, dll.
      // Kemudian, Anda dapat menutup modal dengan memanggil this.closeModal()
      this.successMessage = "Berhasil Disimpan";
      this.successDescription = "Anda berhasil menyimpan data";
      this.showSuccessModal = true;
      setTimeout(() => {
        this.showSuccessModal = false;
      }, 2000);
    },
    changePage(page) {
      this.currentPage = page;
    },
    showModalDetail(item) {
      this.itemToShow = item; // Simpan item yang akan dihapus
      this.showDetailUser = true; // Tampilkan modal
    },
    // Metode untuk menutup modal
    closeModalDetail() {
      this.showDetailUser = false; // Sembunyikan modal
      this.itemToShow = null; // Reset item yang akan ditampilkan
    },
  }
}
</script>