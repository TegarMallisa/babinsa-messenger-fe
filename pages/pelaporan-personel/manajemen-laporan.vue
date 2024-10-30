<template>
  <div>
    <!-- Address -->
    <Address :menu="'Pelaporan Personel'" :pathSubMenu="'/pelaporan-personel/manajemen-laporan'"
      :subMenu="'Manajemen Laporan'" />

    <!-- Judul Halaman -->
    <div class="mt-4 sm:flex sm:justify-between items-center">
      <!-- Bagian Judul -->
      <div class="mb-5">
        <span class="text-[30px] font-semibold">Manajemen Laporan</span>
      </div>
      <!-- Bagian Tombol -->
      <div class="mb-5">
        <button class="bg-card p-1 font-semibold pl-4 pr-2 h-[44px] text-[16px] rounded-lg border shadow"
          @click="downloadLaporan">
          Download
          <Icon name="heroicons:chevron-down" class="h-5 w-5 mr-2 text-muted-foreground" />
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

          <!-- Input 2: Jenis Laporan -->
          <div class="w-full md:w-1/5 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="jenis-laporan" class="block text-[14px] mb-1">Jenis Laporan</label>
            <div class="relative">
              <select id="jenis-laporan" v-model="filterJenisLaporan"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Jenis Laporan</option>
                <option v-for="(item, index) in jenisLaporan" :key="index">{{ item }}</option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon name="heroicons:chevron-down" class="h-5 w-5 text-black" />
              </div>
            </div>
          </div>

          <!-- Input 3: Daerah Militer -->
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

          <!-- Input 4: Jabatan -->
          <div class="w-full md:w-1/5 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="jabatan" class="block text-[14px] mb-1">Jabatan</label>
            <div class="relative">
              <select id="jabatan" v-model="filterJabatan"
                class="w-full py-2 border h-[44px] rounded-lg text-[16px] pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Jabatan</option>
                <option v-for="(item, index) in jabatan" :key="index">{{ item }}</option>
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon name="heroicons:chevron-down" class="h-5 w-5 text-black" />
              </div>
            </div>
          </div>


          <div class="mb-4 mt-7 md:mb-0 item-center">
            <button @click="filteredData"
              class="mr-2 bg-gradient-to-tr from-[#095C37] to-[#099250] hover:from-[#095C37] hover:to-[#095C37] shadow-inner text-white py-2 px-4 h-[44px] text-[16px] rounded-lg ml-auto">Tampilkan</button>
            <button @click="clearFilter" v-if="buttonClearFilter"
              class="bg-red-500 hover:bg-red-800 shadow-inner text-white py-2 px-4 h-[44px] text-[16px] rounded-lg ml-auto">Reset</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Konten -->
    <div class="rounded-lg border bg-card mt-5">
      <!-- Judul Tabel -->
      <div class="sm:flex sm:items-center p-5">
        <div class="mb-4">
          <span class="font-semibold text-[18px] pr-3">Daftar Laporan</span>
          <span class="bg-green-100 p-1 text-green-900 rounded-xl text-[12px]">{{ totalData }} Laporan</span>
        </div>
        <div class="relative ml-auto mb-4">
          <input type="text" v-model="searchTerm" @input="searchFunction" placeholder="Search" 
          class="border rounded-lg p-1 text-[16px] py-2 pl-8" />
          <div class="absolute top-0 left-2 flex items-center h-full text-gray-400">
            <Icon name="heroicons:magnifying-glass" class="h-5 w-5 mr-2 text-muted-foreground" />
          </div>
        </div>
      </div>
      <!-- Tabel -->
      <div class="pt-1 overflow-auto">
        <table class="min-w-full divide-y bg-card">
          <thead class="bg-muted">
            <tr>
              <th scope="col" class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider">No
              </th>
              <th scope="col" class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider">
                Pelapor</th>
              <th scope="col" class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider">
                Jabatan</th>
              <th scope="col" class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider">
                Daerah Militer</th>
              <th scope="col" class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider">
                Jenis Laporan</th>
              <th scope="col" class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider">
                Tanggal Laporan</th>
              <th scope="col" class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider"></th>
            </tr>
          </thead>
          <tbody class="bg-card divide-y divide-gray-200">
            <tr v-for="(item, index) in data" :key="index">
              <td class="px-6 py-4 text-[14px] whitespace-nowrap">{{ (currentPage - 1) * pageSize + index + 1 }}</td>
              <td class="flex px-6 py-4 whitespace-nowrap overflow-hidden overflow-ellipsis">
                <img v-if="item.gambar == '-'" src="/public/account.svg" alt="error"
                  class="h-[40px] w-[40px] mr-3 rounded-full">
                <img v-if="item.gambar && item.gambar != '-'" :src="item.gambar" alt="error"
                  class="h-[40px] w-[40px] mr-3 rounded-full">
                <div class="flex flex-col pl-2">
                  <span class="text-[14px] font-bold ">{{ item.personel }}</span>
                  <span class="text-[14px]">{{ item.id_registrasi }}</span>
                </div>

              </td>
              <td class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[10rem]">{{
                item.jabatan }}
              </td>
              <td class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[10rem]">{{
                item.daerah_militer }}</td>
              <td class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[10rem]">{{
                item.jenis_laporan }}</td>
              <td class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[10rem]">{{
                item.Tanggal_laporan }}</td>
              <td class="flex justify-end px-6 py-4 whitespace-nowrap ">
                <button @click="openDeleteModal(item.id_laporan)" class="">
                  <Icon name="heroicons:trash" class="h-5 w-5 text-muted-foreground text-red-400 hover:text-red-900" />
                </button>
                <button @click="showModalDetail(item.id_laporan)" class=" ml-5">
                  <Icon name="heroicons:eye" class="h-5 w-5 text-muted-foreground text-blue-400 hover:text-blue-900" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>

      </div>
      <!-- Data Kosong -->
      <div class="flex justify-center w-full text-gray-600">
        <span v-if="!data.length" class="text-[14px] text-center">Data tidak ditemukan</span>
      </div>
      <!-- Pagination -->
      <div class="flex justify-between p-4">
        <button @click="prevPage" :disabled="currentPage === 1"
          class="bg-card border h-[36px] w-[114px] text-[14px] border-gray-300 hover:bg-gray-300 px-3 py-1 rounded-md mr-2">
          <Icon name="heroicons:arrow-left" class="h-5 w-5 text-muted-foreground" />
          Previous
        </button>
        <div>
          <button v-for="page in totalPages" :key="page" class="mr-2"
            :class="{ 'bg-green-100 text-[14px] rounded p-1 text-green-800': currentPage === page }"
            @click="changePage(page)">{{
              page }}</button>
        </div>
        <div>
          <button @click="nextPage" :disabled="currentPage >= totalPages"
            class="bg-card border h-[36px] w-[88px] text-[14px] border-gray-300 hover:bg-gray-300 px-3 py-1 rounded-md">
            Next
            <Icon name="heroicons:arrow-right" class="h-5 w-5 text-muted-foreground" />
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Delete -->
    <div v-if="showDeleteModal" class="fixed z-10 inset-0 overflow-y-auto " aria-labelledby="modal-title" role="dialog"
      aria-modal="true">
      <div class="flex items-center justify-center min-h-screen">
        <div class="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity" aria-hidden="true" @click="closeModal">
        </div>
        <div
          class="relative bg-white rounded-lg px-4 pt-5 pb-4 text-left overflow-hidden shadow-xl transform transition-all md:w-[400px] sm:max-w-lg sm:w-full sm:p-6"
          role="dialog" aria-modal="true" aria-labelledby="modal-headline">
          <div>
            <div class="flex justify-center mb-4">
              <img src="/public/alert.svg" alt="delete-icon">
            </div>
            <div class="mt-3 text-center sm:mt-5">
              <h3 class="text-lg leading-6 font-medium text-gray-900" id="modal-headline">
                Hapus Laporan
              </h3>
              <div class="mt-2 mb-4">
                <p class="text-sm text-gray-500">
                  Apakah Anda yakin ingin menghapus laporan ini? Tindakan ini tidak dapat dibatalkan.
                </p>
              </div>
            </div>
          </div>
          <div class="flex justify-center">
            <button @click="deleteItem"
              class="w-full bg-red-600 text-white font-semibold px-4 py-2 rounded-md mr-2">Hapus</button>
            <button @click="closeModal"
              class="w-full bg-white border-2 text-gray-800 font-semibold px-4 py-2 rounded-md ml-2">Cancel</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Detail -->
    <div v-if="showDetail" class="fixed inset-0 p-4 flex items-center justify-center z-50">
      <div class="bg-gray-200 bg-opacity-75 transition-opacity fixed inset-0 z-40" @click="closeModalDetail"
        aria-hidden="true">
      </div>


      <div class="flex item-center p-2 bg-card sm:max-h-fill max-h-full z-50  rounded-lg">
        <div class="rounded-lg bg-card max-h-[810px] text-center max-w-md w-full ">
          <div class="w-full bg-card px-4 py-3 rounded-lg flex justify-between items-center">
            <h2 class="text-lg font-semibold text-gray-900" id="modal-title">Detail Akun</h2>
            <button @click="closeModalDetail" class="text-gray-500 hover:text-gray-700">
              <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>
          </div>
          <div class="max-h-[700px] min-h-[100px] w-full overflow-y-auto pb-8">

            <div class="relative mt-2">
              <div class="flex m-2 mb-6">
                <img v-if="!imagePreview" src="/public/account.svg" alt="error"
                  class="h-16 w-16 bg-gray-200 rounded-full flex-shrink-0">
                <img v-if="imagePreview" :src="imagePreview" alt="error"
                  class="h-16 w-16 bg-gray-200 rounded-full flex-shrink-0">
                <div class="relative m-2 text-left">
                  <div>
                    <span class="text-xl font-bold">{{ detailData.nama }}</span>
                  </div>
                  <div>
                    <span class="text-l">{{ detailData.jabatanXnoregis }}</span>
                  </div>
                </div>
              </div>
              <div v-for="(rows, title) in detailData">
                <div
                  v-if="title != 'lampiran' && title != 'id_personil' && title != 'gambar' && title != 'id_laporan' && title != 'nama' && title != 'jabatanXnoregis'">
                  <div class="flex m-2">
                    <span class="w-full md:w-1/2 text-l text-left">{{ title }}</span>
                    <span class="w-full md:w-1/2 text-l text-left">{{ rows }}</span>
                  </div>
                  <hr>
                </div>

              </div>


              <div class="flex m-2 mt-4">
                <span class="w-full md:w-1/2 text-l text-left">Lampiran</span>
              </div>
              <hr class="mb-6">
              <div v-for="data in detailData.lampiran" class="flex ">
                <img :src="data" alt="">
              </div>

            </div>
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
      filterJenisLaporan: "Pilih Jenis Laporan",
      filterDaerahMiliter: "Pilih Daerah Militer",
      filterJabatan: "Pilih Jabatan",
      date: [],
      msgFilter: "",
      buttonClearFilter: false,

      imagePreview: '',
      laporan: useDataFetch(),
      showDeleteModal: false,
      showSuccessModal: false,
      successMessage: "",
      successDescription: "",
      showDetail: false,
      selectedItem: null,

      data: {},

      dataOriginal: [],
      jenisLaporan: [],
      jabatan: [],
      daerahMiliter: [],

      currentPage: 1,
      pageSize: 10,
      searchTerm: '',

      detailData: [],
      typeData: "all",

      totalPages: 0,
      totalData: '',
      paginatedDataLoaded: false,
    }
  },
  // Memanggil API diawal
  async created() {
    // Fetch all dropdown data concurrently
    await Promise.all([
      this.fetchJenisLaporan(),
      this.fetchJabatan(),
      this.fetchDaerahMiliter()
    ]);

    // Fetch the paginated data
    await this.paginatedData();
  },

  watch: {
    async searchTerm(newVal) {
      this.searchFunction();
    },
  },

  methods: {
    async fetchJenisLaporan() {
      await this.laporan.fetchJenisLaporan();
      this.jenisLaporan = this.laporan.dataJenisLaporan.res.data;
    },
    async fetchJabatan() {
      await this.laporan.fetchJabatan();
      this.jabatan = this.laporan.dataJabatan.res.data;
    },
    async fetchDaerahMiliter() {
      await this.laporan.fetchDaerahMiliter();
      this.daerahMiliter = this.laporan.dataDaerahMiliter.res.data;
    },

    async searchFunction() {
        if (this.searchTerm.trim() !== '') {
            this.typeData = 'search';
            this.currentPage = 1;
            await this.handleSearchData(); // Panggil metode untuk memproses pencarian
        } else {
            this.typeData = 'all';
            await this.paginatedData(); // Jika kosong, tampilkan semua data
        }
    },

    async paginatedData() {
      if (this.typeData === 'all') {
        const data = await this.fetchDataLaporan(this.currentPage.toString());
        this.data = data.filter(item => item);
      } else if (this.typeData === 'filter') {
        await this.handleFilterData();
      } else if (this.typeData === 'search') {
        await this.handleSearchData();
      }
    },

    async filteredData() {
        this.typeData = 'filter';
        this.currentPage = 1;
        await this.handleFilterData();
    },

    async handleFilterData() {
        if (this.filterJenisLaporan === "Pilih Jenis Laporan" &&
            this.filterJabatan === "Pilih Jabatan" &&
            this.filterDaerahMiliter === "Pilih Daerah Militer" &&
            this.date.length === 0) {
            this.msgFilter = "Pilih salah satu filter";
            setTimeout(() => { this.msgFilter = ""; }, 1000);
        } else {
            const [startDate, endDate] = this.date.length > 0 ? formattedDate(this.date) : ["", ""];
            const daerahMiliter = this.filterDaerahMiliter !== "Pilih Daerah Militer" ? this.cariLevel(this.filterDaerahMiliter) : "";
            const jabatan = this.filterJabatan !== "Pilih Jabatan" ? this.filterJabatan : "";
            const jenis = this.filterJenisLaporan !== "Pilih Jenis Laporan" ? this.filterJenisLaporan : "";

            // Siapkan request body
            const reqBody = { startDate, endDate, daerah_militer: daerahMiliter, jabatan, jenis, index: this.currentPage };

            // Ambil data dari API
            try {
                const response = await this.laporan.fetchFilterLaporan(reqBody);
                if (response.data && response.data.res.data) {
                    this.data = response.data.res.data.filter(item => item);
                    const dataLength = response.data.res.datatampil;
                    this.totalPages = Math.ceil(dataLength / this.pageSize);
                    this.buttonClearFilter = true;
                } else {
                    this.data = [];
                    this.totalPages = 1;
                }
            } catch (error) {
                console.error("Error fetching filtered data:", error);
            }
        }
    },

    async handleSearchData() {
        // Siapkan body request untuk API
        const reqBody = { search: this.searchTerm, index: this.currentPage };
        try {
            // Panggil API untuk mencari laporan
            const response = await this.laporan.fetchSearchLaporan(reqBody);
            if (response && response.data && response.data.res && response.data.res.data) {
                this.data = response.data.res.data.filter(item => item); // Memperbarui data dengan hasil pencarian
                const dataLength = response.data.res.datatampil;
                this.totalPages = Math.ceil(dataLength / this.pageSize);
            } else {
                this.data = []; // Jika tidak ada data, kosongkan
                this.totalPages = 1;
            }
        } catch (error) {
            console.error("Error during search:", error);
        }
    },

    async fetchDataLaporan(page) {
      const { data } = await this.laporan.fetchLaporan(page);
      const dataLength = data.res.datatampil;
      this.totalData = data.res.totalData;
      this.totalPages = Math.ceil(dataLength / 10);
      return data.res.data;
    },

    async clearFilter() {
      this.filterDaerahMiliter = "Pilih Daerah Militer";
      this.filterJenisLaporan = "Pilih Jenis Laporan";
      this.filterJabatan = "Pilih Jabatan";
      this.date = [];
      this.currentPage = 1;
      this.typeData = "all";
      await this.paginatedData();
      this.buttonClearFilter = false;
    },

    cariLevel(daerahMiliter) {
      const inputDaerahMiliter = daerahMiliter.toUpperCase();
      const data = this.daerahMiliter.find(item => item.daerah_militer.toUpperCase() === inputDaerahMiliter);
      return data ? data.level : '';
    },

    async nextPage() {
      this.currentPage++;
      await this.paginatedData();
    },
    async prevPage() {
      this.currentPage--;
      await this.paginatedData();
    },

    async deleteItem() {
      const { data } = await this.laporan.deleteLaporan(this.selectedItem);
      if (data._rawValue) {
        await this.paginatedData();
        this.selectedItem = null;
        this.showDeleteModal = false;
        this.successMessage = "Berhasil Dihapus";
        this.successDescription = "Anda berhasil menghapus laporan";
        this.showSuccessModal = true;
        setTimeout(() => { this.showSuccessModal = false; }, 2000);
      }
    },
    closeModalDetail() {
      this.showDetail = false; // Sembunyikan modal
      this.itemToShow = null; // Reset item yang akan ditampilkan
    },

    //Fitur Download Excel
    async downloadLaporan() {
      try {
        // Panggil API untuk mengunduh laporan
        const response = await this.laporan.downloadLaporan();
        
        const blob = new Blob([response], { type: response.headers.get('content-type') });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'LaporanData.xlsx';
        document.body.appendChild(a);
        a.click();
        setTimeout(() => {
          document.body.removeChild(a);
          window.URL.revokeObjectURL(url);
        }, 0);
      } catch (error) {
        console.error('Error during file download:', error);
      }
    },


    openDeleteModal(item) {
      this.showDeleteModal = true;
      this.selectedItem = item;
    },
    closeModal() {
      this.showDeleteModal = false;
      this.selectedItem = null;
    },
    async showModalDetail(id_laporan) {
      const data = await this.detail(id_laporan);
      this.detailData = data;
      this.imagePreview = data.gambar;
      this.itemToShow = id_laporan;
      this.showDetail = true;
    },
    async detail(id_laporan) {
      const { data } = await this.laporan.fetchDetailLaporan(id_laporan);
      return data.res.data;
    },
    async changePage(page) {
      this.currentPage = page;
      await this.paginatedData();
    },
  }
}
</script>
