<template>
    <div class="container pt-5">
        <NuxtLink to="/dashboard">
            <Icon name="heroicons:home" class="h-5 w-5 mr-1 text-muted-foreground" />
        </NuxtLink>

        <Icon name="heroicons:chevron-right" class="h-4 w-4 mr-1 text-muted-foreground" />

           <span class="mr-2 text-gray-500 text-xs">Manajemen Wilayah</span> 

        <Icon name="heroicons:chevron-right" class="h-4 w-4 mr-1 text-muted-foreground" />

        <NuxtLink to="/pelaporan-personel/manajemen-laporan" class="text-gray-500 text-xs">
            Daftar Anggota
        </NuxtLink>

        <div class="mt-4 flex justify-between items-center">
            <span class="text-2xl font-semibold">Daftar Anggota</span>
            <div class="">
                <button class="bg-white font-semibold p-2 pl-5 rounded-md border shadow mr-3">
                    Download
                    <Icon name="heroicons:chevron-down" class="h-5 w-5 mr-2 text-muted-foreground" />
                </button>
                <button class="bg-white font-semibold p-2 pl-3 pr-3 rounded-md border shadow">
                    <Icon name="heroicons:cloud-arrow-up" class="h-5 w-5 mr-2 text-muted-foreground" />
                    Import Data
                </button>
            </div>
        </div>

        

        <div class="rounded-lg border bg-white mt-5 p-5">
            <div class="flex items-center justify-center">
                <div class="flex flex-wrap items-center justify-between w-full">

                    <!-- Input 1: Daerah Militer -->
                    <div class="w-full md:w-1/6 mb-4 md:mb-0 pr-4 flex-grow">
                        <label for="daerah-militer" class="block mb-1">Kodam</label>
                        <div class="relative">
                            <select id="daerah-militer" class="w-full pr-4 py-2 border rounded-md">
                                <option disabled selected>Pilih Kodam</option>
                                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
                            </select>
                            <HeroIconChevronDown class="absolute top-3 right-3 h-6 w-6 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    <!-- Input 2: Jabatan -->
                    <div class="w-full md:w-1/6 pr-4 flex-grow">
                        <label for="jabatan" class="block mb-1">Korem</label>
                        <div class="relative">
                            <select id="jabatan" class="w-full pr-4 py-2 border rounded-md ">
                                <option disabled selected>Pilih Korem</option>
                                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
                            </select>
                            <HeroIconChevronDown class="absolute top-3 right-3 h-6 w-6 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    <!-- Input 2: Jabatan -->
                    <div class="w-full md:w-1/6 pr-4 flex-grow">
                        <label for="jabatan" class="block mb-1">Kodim</label>
                        <div class="relative">
                            <select id="jabatan" class="w-full pr-4 py-2 border rounded-md ">
                                <option disabled selected>Pilih Kodim</option>
                                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
                            </select>
                            <HeroIconChevronDown class="absolute top-3 right-3 h-6 w-6 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    <!-- Input 2: Jabatan -->
                    <div class="w-full md:w-1/6 pr-4 flex-grow">
                        <label for="jabatan" class="block mb-1">Koramil</label>
                        <div class="relative">
                            <select id="jabatan" class="w-full pr-4 py-2 border rounded-md ">
                                <option disabled selected>Pilih Koramil</option>
                                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
                            </select>
                            <HeroIconChevronDown class="absolute top-3 right-3 h-6 w-6 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    <!-- Input 2: Jabatan -->
                    <div class="w-full md:w-1/6 pr-4 flex-grow">
                        <label for="jabatan" class="block mb-1">Binaan</label>
                        <div class="relative">
                            <select id="jabatan" class="w-full pr-4 py-2 border rounded-md ">
                                <option disabled selected>Pilih Binaan</option>
                                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
                            </select>
                            <HeroIconChevronDown class="absolute top-3 right-3 h-6 w-6 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    

                    <div class="mb-4 mt-7 md:mb-0 ">
                        <button id="buttonTampilkan" class="bg-green-800 text-white py-2 px-4 rounded-md ml-auto">Tampilkan</button>
                    </div>
                </div>
            </div>
        </div>

        <div class="rounded-lg border bg-white mt-5">
        <div class="flex items-center p-5">
        <span class="font-semibold pr-3">Daftar Anggota</span>
        <span class="bg-green-100 p-1 text-green-900 rounded-xl text-xs">100 Akun</span>
        <div class="relative ml-auto">
            <input type="text" id="periode-laporan" placeholder="Search" class="border p-1 pl-8">
            <div class="absolute top-0 left-2 flex items-center h-full text-gray-400">
            <Icon name="heroicons:magnifying-glass" class="h-5 w-5 mr-2 text-muted-foreground" />
            </div>
        </div>
        </div>
        <div class="pt-1">
        <table class="min-w-full divide-y bg-white">
            <thead class="bg-gray-50">
            <tr>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">No</th>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">No.Registrasi</th>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">Nama Anggota</th>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">Wilayah</th>
                <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider"></th>
            </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="(item, index) in paginatedData" :key="index">
                <td class="px-6 py-4 whitespace-nowrap">{{ (currentPage - 1) * pageSize + index + 1 }}</td>
                <td class="px-6 py-4 whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[10rem]">{{ item.pelapor }}</td>
                <td class="px-6 py-4 whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[10rem]">{{ item.jabatan }}</td>
                <td class="px-6 py-4 whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[10rem]">{{ item.daerahMiliter }}</td>
                <td class="px-6 py-4 whitespace-nowrap">
                <button @click="deleteItem(item)" class="">
                    <Icon name="heroicons:trash" class="h-5 w-5 text-muted-foreground text-red-600 hover:text-red-900" />
                </button>
                <button @click="deleteItem(item)" class="ml-5">
                    <Icon name="heroicons:pencil" class="h-5 w-5 text-muted-foreground text-orange-600 hover:text-orange-900" />
                </button>
                <button @click="viewItem(item)" class=" ml-5">
                    <Icon name="heroicons:eye" class="h-5 w-5 text-muted-foreground text-blue-500 hover:text-blue-900" />
                </button>
                </td>
            </tr>
            </tbody>
        </table>
        <div class="flex justify-between p-4">
            <button @click="prevPage" :disabled="currentPage === 1" class="bg-white border-2 border-gray-300 hover:bg-gray-300 px-3 py-1 rounded-md mr-2">
                <Icon name="heroicons:arrow-left" class="h-5 w-5 text-muted-foreground" />
                Previous
            </button>
            <div>
            <span v-for="page in totalPages" :key="page" class="mr-2" :class="{ 'bg-green-100 rounded p-1 text-green-800': currentPage === page }" @click="changePage(page)">{{ page }}</span>
            </div>
            <div>
            <button @click="nextPage" :disabled="currentPage * pageSize >= data.length" class="bg-white border-2 border-gray-300 hover:bg-gray-300 px-3 py-1 rounded-md">
                Next
                <Icon name="heroicons:arrow-right" class="h-5 w-5 text-muted-foreground" />
            </button>
            </div>
        </div>
        </div>
  </div>




    </div>
  </template>

<script>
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