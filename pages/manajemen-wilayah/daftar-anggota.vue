<template>
  <div>
    <!-- address -->
    <Address :menu="'Manajemen Wilayah'" :pathSubMenu="'/manajemen-wilayah/daftar-anggota'"
      :subMenu="'Daftar Anggota'" />

    <!-- Judul Halaman -->
    <div class="mt-4  sm:flex sm:justify-between items-center">
      <!-- Bagian Judul -->
      <div class="mb-5">
        <span class="text-[30px] font-semibold">Manajemen Anggota</span>
      </div>
      <!-- Bagian Tombol -->
      <div class="mb-5">
        <button class="bg-white font-semibold p-2 pl-5 h-[44px] ext-[16px] rounded-lg border shadow mr-3">
          Download
          <Icon name="heroicons:chevron-down" class="h-5 w-5 mr-2 text-muted-foreground" />
        </button>
        <button class="bg-white font-semibold p-2 pl-5 h-[44px] ext-[16px] rounded-lg border shadow mr-3">
          <Icon name="heroicons:cloud-arrow-up" class="h-5 w-5 mr-2 text-muted-foreground" />
          Import Data
        </button>
      </div>
    </div>

    <!-- filter -->
    <div class="rounded-lg border bg-white mt-5 p-5">
      <div class="flex items-center justify-center">
        <div class="flex flex-wrap items-center justify-between w-full">
          <!-- Input 1: Kodam -->
          <div class="w-full md:w-1/6 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="daerah-militer" class="block text-[14px] mb-1">Pilih Kodam</label>
            <div class="relative">
              <select id="daerah-militer"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Kodam</option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon name="heroicons:chevron-down" class="h-5 w-5 text-black" />
              </div>
            </div>
          </div>

          <!-- Input 2: Korem -->
          <div class="w-full md:w-1/6 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="daerah-militer" class="block text-[14px] mb-1">Pilih Korem</label>
            <div class="relative">
              <select id="daerah-militer"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Korem</option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon name="heroicons:chevron-down" class="h-5 w-5 text-black" />
              </div>
            </div>
          </div>

          <!-- Input 3: Kodim -->
          <div class="w-full md:w-1/6 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="daerah-militer" class="block text-[14px] mb-1">Pilih Kodim</label>
            <div class="relative">
              <select id="daerah-militer"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Kodim</option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon name="heroicons:chevron-down" class="h-5 w-5 text-black" />
              </div>
            </div>
          </div>

          <!-- Input 4: Koramil -->
          <div class="w-full md:w-1/6 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="daerah-militer" class="block text-[14px] mb-1">Pilih Koramil</label>
            <div class="relative">
              <select id="daerah-militer"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Koramil</option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon name="heroicons:chevron-down" class="h-5 w-5 text-black" />
              </div>
            </div>
          </div>

          <!-- Input 5: Binaan -->
          <div class="w-full md:w-1/6 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="daerah-militer" class="block text-[14px] mb-1">Pilih Binaan</label>
            <div class="relative">
              <select id="daerah-militer"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Binaan</option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon name="heroicons:chevron-down" class="h-5 w-5 text-black" />
              </div>
            </div>
          </div>

          <!-- Button -->
          <div class="mb-4 mt-7 md:mb-0 ">
            <button id="buttonTampilkan"
              class="bg-gradient-to-tr from-[#095C37] to-[#099250] hover:from-[#095C37] hover:to-[#095C37] shadow-inner text-white py-2 px-4 h-[44px] text-[16px] rounded-lg ml-auto">Tampilkan</button>
          </div>
        </div>
      </div>
    </div>

    <!-- Konten -->
    <div class="rounded-lg border bg-white mt-5">
      <!-- Judul Tabel -->
      <div class="sm:flex sm:items-center p-5 pb-1">
        <div class="mb-4">
          <span class="font-semibold text-[18px] pr-3">Daftar Anggota</span>
        </div>
        <div class="relative ml-auto mb-4">
          <input type="text" id="periode-laporan" placeholder="Search"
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
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">No</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">No.Registrasi
              </th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">Nama Anggota
              </th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">Wilayah</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider"></th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="(item, index) in paginatedData" :key="index">
              <td class="px-6 py-4 whitespace-nowrap">{{ (currentPage - 1) * pageSize + index + 1 }}</td>
              <td class="px-6 py-4 whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[10rem]">{{ item.pelapor }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[10rem]">{{ item.jabatan }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[10rem]">{{
      item.daerahMiliter }}</td>
              <td class="flex justify-end px-6 py-4 whitespace-nowrap">
                <button @click="deleteItem(item)" class="">
                  <Icon name="heroicons:trash" class="h-5 w-5 text-red-600 hover:text-red-900" />
                </button>
                <button @click="deleteItem(item)" class="ml-5">
                  <Icon name="heroicons:pencil"
                    class="h-5 w-5 text-orange-600 hover:text-orange-900" />
                </button>
                <button @click="viewItem(item)" class=" ml-5">
                  <Icon name="heroicons:eye" class="h-5 w-5 text-blue-500 hover:text-blue-900" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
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




  </div>
</template>

<script>
definePageMeta({
  middleware: ['auth']
});
export default {
  data() {
    return {
      data: [
        {
          pelapor: "John Doe",
          jabatan: "Komandan",
          daerahMiliter: "Wilayah A",
          jenisLaporan: "Laporan Harian",
          tanggalLaporan: "2024-03-08",
          status: "Aktif"
        },
        {
          pelapor: "Jane Smith",
          jabatan: "Kepala Intelijen",
          daerahMiliter: "Wilayah B",
          jenisLaporan: "Laporan Mingguan",
          tanggalLaporan: "2024-03-07",
          status: "Aktif"
        },
        {
          pelapor: "Alice Johnson",
          jabatan: "Analis",
          daerahMiliter: "Wilayah C",
          jenisLaporan: "Laporan Bulanan",
          tanggalLaporan: "2024-03-06",
          status: "Aktif"
        },
        {
          pelapor: "Bob Brown",
          jabatan: "Staf Operasi",
          daerahMiliter: "Wilayah D",
          jenisLaporan: "Laporan Tahunan",
          tanggalLaporan: "2024-03-05",
          status: "Aktif"
        },
        {
          pelapor: "Eva Wilson",
          jabatan: "Kepala Logistik",
          daerahMiliter: "Wilayah E",
          jenisLaporan: "Laporan Harian",
          tanggalLaporan: "2024-03-04",
          status: "Aktif"
        },
        {
          pelapor: "Michael Johnson",
          jabatan: "Kepala Keuangan",
          daerahMiliter: "Wilayah F",
          jenisLaporan: "Laporan Mingguan",
          tanggalLaporan: "2024-03-03",
          status: "Aktif"
        },
        {
          pelapor: "Sarah White",
          jabatan: "Kepala Personalia",
          daerahMiliter: "Wilayah G",
          jenisLaporan: "Laporan Bulanan",
          tanggalLaporan: "2024-03-02",
          status: "Aktif"
        },
        {
          pelapor: "David Martinez",
          jabatan: "Staf Administrasi",
          daerahMiliter: "Wilayah H",
          jenisLaporan: "Laporan Tahunan",
          tanggalLaporan: "2024-03-01",
          status: "Aktif"
        },
        {
          pelapor: "Emily Brown",
          jabatan: "Analis Data",
          daerahMiliter: "Wilayah I",
          jenisLaporan: "Laporan Harian",
          tanggalLaporan: "2024-02-29",
          status: "Aktif"
        },
        {
          pelapor: "James Taylor",
          jabatan: "Kepala Teknologi Informasi",
          daerahMiliter: "Wilayah J",
          jenisLaporan: "Laporan Mingguan",
          tanggalLaporan: "2024-02-28",
          status: "Aktif"
        },
        {
          pelapor: "Olivia Anderson",
          jabatan: "Kepala Operasi",
          daerahMiliter: "Wilayah K",
          jenisLaporan: "Laporan Bulanan",
          tanggalLaporan: "2024-02-27",
          status: "Aktif"
        },
        {
          pelapor: "Daniel Miller",
          jabatan: "Staf Produksi",
          daerahMiliter: "Wilayah L",
          jenisLaporan: "Laporan Tahunan",
          tanggalLaporan: "2024-02-26",
          status: "Aktif"
        },
        {
          pelapor: "Sophia Thomas",
          jabatan: "Kepala Penjualan",
          daerahMiliter: "Wilayah M",
          jenisLaporan: "Laporan Harian",
          tanggalLaporan: "2024-02-25",
          status: "Aktif"
        },
        {
          pelapor: "Matthew Jackson",
          jabatan: "Staf Pemasaran",
          daerahMiliter: "Wilayah N",
          jenisLaporan: "Laporan Mingguan",
          tanggalLaporan: "2024-02-24",
          status: "Aktif"
        },
        {
          pelapor: "Ava Harris",
          jabatan: "Kepala Pengadaan",
          daerahMiliter: "Wilayah O",
          jenisLaporan: "Laporan Bulanan",
          tanggalLaporan: "2024-02-23",
          status: "Aktif"
        },
        {
          pelapor: "William Wilson",
          jabatan: "Kepala Sumber Daya Manusia",
          daerahMiliter: "Wilayah P",
          jenisLaporan: "Laporan Tahunan",
          tanggalLaporan: "2024-02-22",
          status: "Aktif"
        },
        // Add more dummy data as needed
      ],
      currentPage: 1,
      pageSize: 5
    }
  },
  computed: {
    paginatedData() {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      return this.data.slice(startIndex, endIndex);
    },
    totalPages() {
      return Math.ceil(this.data.length / this.pageSize);
    }
  },
  methods: {
    nextPage() {
      this.currentPage++;
    },
    prevPage() {
      this.currentPage--;
    },
    editItem(item) {
      // Handle edit action
    },
    deleteItem(item) {
      // Handle delete action
    },
    changePage(page) {
      this.currentPage = page;
    }
  }
}
</script>