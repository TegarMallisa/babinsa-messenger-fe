<template>
    <div class="container pt-5">
        <NuxtLink to="/dashboard">
            <Icon name="heroicons:home" class="h-5 w-5 mr-1 text-muted-foreground" />
        </NuxtLink>

        <Icon name="heroicons:chevron-right" class="h-4 w-4 mr-1 text-muted-foreground" />

           <span class="mr-2 text-gray-500 text-xs">Manajemen Wilayah</span> 

        <Icon name="heroicons:chevron-right" class="h-4 w-4 mr-1 text-muted-foreground" />

        <NuxtLink to="/pelaporan-personel/boardcast-pesan" class="text-gray-500 text-xs">
            Boardcast Pesan
        </NuxtLink>

        <div class="mt-4 flex justify-between items-center">
            <span class="text-2xl font-semibold">Boardcast Pesan</span>
            <div class="">
                <button class="bg-white font-semibold p-2 pl-5 rounded-md border shadow mr-3">
                    Download
                    <Icon name="heroicons:chevron-down" class="h-5 w-5 mr-2 text-muted-foreground" />
                </button>
                <button class="bg-green-800  text-white font-semibold p-2 rounded-md border shadow">
                    <Icon name="heroicons:plus" class="h-5 w-5 text-white text-muted-foreground" />
                    Buat Pesan  
                </button>
            </div>
        </div>

        <div class="rounded-lg border bg-white mt-5">
      <div class="flex items-center p-5">
        <span class="font-semibold pr-3">Message List</span>
        <span class="bg-green-100 p-1 text-green-900 rounded-xl text-xs">{{ data.length }} Messages</span>
      </div>
      <div class="pt-1">
        <table class="min-w-full divide-y bg-white">
          <thead class="bg-gray-50">
            <tr>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">No</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">Judul Pesan</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">Type</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">Date</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">Tanggal Dibuat</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider">Status</th>
              <th scope="col" class="px-6 py-3 text-left text-xs font-medium text-gray-500 tracking-wider"></th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="(item, index) in paginatedData" :key="index">
              <td class="px-6 py-4 whitespace-nowrap">{{ (currentPage - 1) * pageSize + index + 1 }}</td>
              <td class="px-6 py-4 whitespace-nowrap">{{ item.title }}</td>
              <td class="px-6 py-4 whitespace-nowrap">{{ item.type }}</td>
              <td class="px-6 py-4 whitespace-nowrap">{{ item.date }}</td>
              <td class="px-6 py-4 whitespace-nowrap">{{ item.createdDate }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span :class="[item.status === 'Terkirim' ? 'bg-green-100 text-green-900' : 'bg-yellow-100 text-yellow-900', 'p-1 rounded-xl text-xs']">{{ item.status }}</span>
              </td>
              <td class="px-5 py-4 whitespace-nowrap">
                <button @click="deleteItem(item)" class="">
                  <Icon name="heroicons:trash" class="h-5 w-5 text-muted-foreground text-red-600 hover:text-red-900" />
                </button>
                <button @click="editItem(item)" class="ml-5">
                  <Icon name="heroicons:pencil" class="h-5 w-5 text-muted-foreground text-orange-600 hover:text-orange-900" />
                </button>
                <button @click="viewItem(item)" class="ml-5">
                  <Icon name="heroicons:eye" class="h-5 w-5 text-muted-foreground text-blue-500 hover:text-blue-900" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <!-- Pagination -->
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
</template>


<script>
export default {
  data() {
    return {
      data: [
        {
          title: "Important Message",
          type: "Info",
          date: "2024-03-08",
          createdDate: "2024-03-07",
          status: "Terkirim"
        },
        {
          title: "Urgent Notice",
          type: "Alert",
          date: "2024-03-07",
          createdDate: "2024-03-06",
          status: "Pending"
        },
        // Add more message data as needed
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