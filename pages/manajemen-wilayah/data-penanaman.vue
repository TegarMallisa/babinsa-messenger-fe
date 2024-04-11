<template>
  <div>
    <!-- address -->
    <Address :menu="'Manajemen Wilayah'" :pathSubMenu="'/manajemen-wilayah/data-penanaman'"
      :subMenu="'Data Penanaman'" />


    <!-- Judul Halaman -->
    <div class="mt-4  sm:flex sm:justify-between items-center">
      <!-- Bagian Judul -->
      <div class="mb-5">
        <span class="text-[30px] font-semibold">Data Penanaman</span>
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
        <button
          class=" mt-3 bg-gradient-to-tr from-[#095C37] to-[#099250] hover:from-[#095C37] hover:to-[#095C37] shadow-inner text-white font-semibold p-2 pr-4 pl-4 h-[44px] ext-[16px] rounded-lg border ">
          <Icon name="heroicons:plus" class="h-5 w-5 text-white text-muted-foreground" />
          Area Tanam
        </button>
      </div>
    </div>

    <!-- filter -->
    <div class="rounded-lg border bg-white mt-5 p-5">
      <div class="flex items-center justify-center">
        <div class="flex flex-wrap items-center justify-between w-full">
          <!-- Input 1: Provinsi -->
          <div class="w-full md:w-1/5 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="daerah-militer" class="block text-[14px] mb-1">Pilih Provinsi</label>
            <div class="relative">
              <select id="daerah-militer"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Provinsi</option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon name="heroicons:chevron-down" class="h-5 w-5 text-black" />
              </div>
            </div>
          </div>

          <!-- Input 2: Kabupaten -->
          <div class="w-full md:w-1/5 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="daerah-militer" class="block text-[14px] mb-1">Pilih Kabupaten</label>
            <div class="relative">
              <select id="daerah-militer"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Kabupaten</option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon name="heroicons:chevron-down" class="h-5 w-5 text-black" />
              </div>
            </div>
          </div>

          <!-- Input 3: Kecamatan -->
          <div class="w-full md:w-1/5 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="daerah-militer" class="block text-[14px] mb-1">Pilih Kecamatan</label>
            <div class="relative">
              <select id="daerah-militer"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Kecamatan</option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
                <Icon name="heroicons:chevron-down" class="h-5 w-5 text-black" />
              </div>
            </div>
          </div>

          <!-- Input 4: Desa -->
          <div class="w-full md:w-1/5 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="daerah-militer" class="block text-[14px] mb-1">Pilih Desa</label>
            <div class="relative">
              <select id="daerah-militer"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem;"> <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Desa</option>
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
    <!-- konten -->
    <div class="rounded-lg border bg-white mt-5">
      <!-- Judul Tabel -->
      <div class="sm:flex sm:items-center p-5 pb-1">
        <div class="mb-4">
          <span class="font-semibold text-[18px] pr-3">Rekap Tanaman</span>
        </div>
        <div class="relative ml-auto mb-4">
          <input type="text" id="periode-laporan" placeholder="Search"
            class="border rounded-lg p-1 text-[16px] py-2 pl-8">
          <div class="absolute top-0 left-2 flex items-center h-full text-gray-400">
            <Icon name="heroicons:magnifying-glass" class="h-5 w-5 mr-2 text-muted-foreground" />
          </div>
        </div>
      </div>
      <div class="pt-1 overflow-auto">
        <table class="min-w-full divide-y bg-white">
          <thead class="bg-gray-50">
            <tr>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">No
              </th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Nama Area</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Luas Area (Ha)</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Penanggung Jawab</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Lokasi Tanam</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Jumlah Tanam</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"></th>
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
              <td class="flex justify-end px-6 py-4 whitespace-nowrap">
                <button @click="deleteItem(item)" class="">
                  <Icon name="heroicons:trash" class="h-5 w-5 text-muted-foreground text-red-600 hover:text-red-900" />
                </button>
                <button @click="deleteItem(item)" class="ml-5">
                  <Icon name="heroicons:pencil"
                    class="h-5 w-5 text-muted-foreground text-orange-600 hover:text-orange-900" />
                </button>
                <button @click="viewItem(item)" class=" ml-5">
                  <Icon name="heroicons:eye" class="h-5 w-5 text-muted-foreground text-blue-500 hover:text-blue-900" />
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
