<template>
    <div class="container pt-5">
        <NuxtLink to="/dashboard">
            <Icon name="heroicons:home" class="h-5 w-5 mr-1 text-muted-foreground" />
        </NuxtLink>

        <Icon name="heroicons:chevron-right" class="h-4 w-4 mr-1 text-muted-foreground" />

           <span class="mr-2 text-gray-500 text-xs">Manajemen Wilayah</span> 

        <Icon name="heroicons:chevron-right" class="h-4 w-4 mr-1 text-muted-foreground" />

        <NuxtLink to="/pelaporan-personel/manajemen-laporan" class="text-gray-500 text-xs">
            Data Penanaman
        </NuxtLink>

        <div class="mt-4 flex justify-between items-center">
            <span class="text-2xl font-semibold">Data Penanaman</span>
            <div class="">
                <button class="bg-white font-semibold p-2 pl-5 rounded-md border shadow mr-3">
                    Download
                    <Icon name="heroicons:chevron-down" class="h-5 w-5 mr-2 text-muted-foreground" />
                </button>
                <button class="bg-white font-semibold p-2 pl-5 pr-3 rounded-md border shadow mr-3">
                    <Icon name="heroicons:cloud-arrow-up" class="h-5 w-5 mr-2 text-muted-foreground" />
                    Import Data
                </button>
                <button class="bg-green-800  text-white font-semibold p-2 rounded-md border shadow">
                    <Icon name="heroicons:plus" class="h-5 w-5 text-white text-muted-foreground" />
                    Area Tanam
                </button>
            </div>
        </div>

        

        <div class="rounded-lg border bg-white mt-5 p-5">
            <div class="flex items-center justify-center">
                <div class="flex flex-wrap items-center justify-between w-full">
                    <!-- Input 1: Daerah Militer -->
                    <div class="w-full md:w-1/5 mb-4 md:mb-0 pr-4 flex-grow">
                        <label for="daerah-militer" class="block mb-1">Provinsi</label>
                        <div class="relative">
                            <select id="daerah-militer" class="w-full pr-4 py-2 border rounded-md">
                                <option disabled selected>Pilih Provinsi</option>
                                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
                            </select>
                            <HeroIconChevronDown class="absolute top-3 right-3 h-6 w-6 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    <!-- Input 2: Daerah Militer -->
                    <div class="w-full md:w-1/5 mb-4 md:mb-0 pr-4 flex-grow">
                        <label for="daerah-militer" class="block mb-1">Kabupaten</label>
                        <div class="relative">
                            <select id="daerah-militer" class="w-full pr-4 py-2 border rounded-md">
                                <option disabled selected>Pilih Kabupaten</option>
                                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
                            </select>
                            <HeroIconChevronDown class="absolute top-3 right-3 h-6 w-6 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    <!-- Input 3: Daerah Militer -->
                    <div class="w-full md:w-1/5 mb-4 md:mb-0 pr-4 flex-grow">
                        <label for="daerah-militer" class="block mb-1">Kecamatan</label>
                        <div class="relative">
                            <select id="daerah-militer" class="w-full pr-4 py-2 border rounded-md">
                                <option disabled selected>Pilih Kecamatan</option>
                                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
                            </select>
                            <HeroIconChevronDown class="absolute top-3 right-3 h-6 w-6 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    <!-- Input 4: Jabatan -->
                    <div class="w-full md:w-1/5 pr-4 flex-grow">
                        <label for="jabatan" class="block mb-1">Desa</label>
                        <div class="relative">
                            <select id="jabatan" class="w-full pr-4 py-2 border rounded-md ">
                                <option disabled selected>Pilih Desa</option>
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
        <span class="font-semibold pr-3">Rekap Tanaman</span>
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
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Area</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Luas Area (Ha)</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Penanggung Jawab</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Lokasi Tanam</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Jumlah Tanam</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Aksi</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="(item, index) in paginatedData" :key="index">
              <td class="px-6 py-4 whitespace-nowrap">{{ (currentPage - 1) * pageSize + index + 1 }}</td>
              <td class="px-6 py-4 whitespace-nowrap">{{ item.namaArea }}</td>
              <td class="px-6 py-4 whitespace-nowrap">{{ item.luasArea }}</td>
              <td class="px-6 py-4 whitespace-nowrap">{{ item.penanggungJawab }}</td>
              <td class="px-6 py-4 whitespace-nowrap">{{ item.lokasiTanam }}</td>
              <td class="px-6 py-4 whitespace-nowrap">{{ item.jumlahTanam }}</td>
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
          namaArea: "Area 1",
          luasArea: "10",
          penanggungJawab: "John Doe",
          lokasiTanam: "Lokasi A",
          jumlahTanam: "500"
        },
        {
          namaArea: "Area 2",
          luasArea: "8",
          penanggungJawab: "Jane Smith",
          lokasiTanam: "Lokasi B",
          jumlahTanam: "300"
        },
        {
          namaArea: "Area 3",
          luasArea: "12",
          penanggungJawab: "Alice Johnson",
          lokasiTanam: "Lokasi C",
          jumlahTanam: "700"
        },
        {
          namaArea: "Area 4",
          luasArea: "9",
          penanggungJawab: "Bob Brown",
          lokasiTanam: "Lokasi D",
          jumlahTanam: "400"
        },
        {
          namaArea: "Area 5",
          luasArea: "15",
          penanggungJawab: "Eva Wilson",
          lokasiTanam: "Lokasi E",
          jumlahTanam: "800"
        },
        {
          namaArea: "Area 6",
          luasArea: "7",
          penanggungJawab: "Michael Johnson",
          lokasiTanam: "Lokasi F",
          jumlahTanam: "200"
        },
        {
          namaArea: "Area 7",
          luasArea: "11",
          penanggungJawab: "Sarah White",
          lokasiTanam: "Lokasi G",
          jumlahTanam: "600"
        },
        {
          namaArea: "Area 8",
          luasArea: "13",
          penanggungJawab: "David Martinez",
          lokasiTanam: "Lokasi H",
          jumlahTanam: "900"
        }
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
