<template>
    <div>

        <!-- konten -->
        <div class="rounded-lg border bg-card mt-5">
            <div class="sm:flex sm:items-center p-5">
                <div class="mb-4">
                    <span class="font-semibold text-[18px] pr-3">Data Pohon Komando</span>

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
                <table class="min-w-full divide-y bg-card">
                    <thead class="bg-gray-50">
                        <tr>
                            <th scope="col"
                                class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider">No</th>
                            <th scope="col"
                                class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider">Akun
                                Personel
                            </th>
                            <th scope="col"
                                class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider">Nama
                                Dapil
                            </th>
                            <th scope="col"
                                class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider">Wilayah
                            </th>
                            <th scope="col"
                                class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider"></th>
                        </tr>
                    </thead>
                    <tbody class="bg-card divide-y divide-gray-200">
                        <tr v-for="(item, index) in paginatedData" :key="index">
                            <td class="px-6 py-4 text-[14px] whitespace-nowrap">{{ (currentPage - 1) * pageSize + index
                            + 1 }}</td>
                            <td
                                class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]">
                                {{
                            item.pelapor }}
                            </td>
                            <td
                                class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]">
                                {{
                            item.namaDapil
                        }}</td>
                            <td
                                class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]">
                                {{
                                item.wilayah }}
                            </td>
                            <td class="flex px-5 py-4 whitespace-nowrap justify-end">

                                <button @click="deleteItem(item)" class="">
                                    <Icon name="heroicons:arrow-path-rounded-square"
                                        class="h-5 w-5 text-muted-foreground text-purple-600 hover:text-purple-900" />
                                </button>
                                <button @click="deleteItem(item)" class="ml-5">
                                    <Icon name="heroicons:trash"
                                        class="h-5 w-5 text-muted-foreground text-red-600 hover:text-red-900" />
                                </button>
                                <button @click="editItem(item)" class="ml-5">
                                    <Icon name="heroicons:pencil"
                                        class="h-5 w-5 text-muted-foreground text-orange-600 hover:text-orange-900" />
                                </button>
                                <button @click="viewItem(item)" class="ml-5">
                                    <Icon name="heroicons:eye"
                                        class="h-5 w-5 text-muted-foreground text-blue-400 hover:text-blue-700" />
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>


            </div>
            <!-- Pagination -->
            <div class="flex justify-between p-4">
                <button @click="prevPage" :disabled="currentPage === 1"
                    class="bg-card border h-[36px] w-[114px] text-[14px] border-gray-300 hover:bg-gray-300 px-3 py-1 rounded-md mr-2">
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
                        class="bg-card border h-[36px] w-[88px] text-[14px] border-gray-300 hover:bg-gray-300 px-3 py-1 rounded-md">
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
                    pelapor: "John Doe",
                    namaDapil: "Dapil A",
                    wilayah: "Wilayah X",
                    status: "Aktif"
                },
                {
                    pelapor: "Jane Smith",
                    namaDapil: "Dapil B",
                    wilayah: "Wilayah Y",
                    status: "Aktif"
                },
                // Add more dummy data as needed
            ],
            currentPage: 1,
            pageSize: 5
        };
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
        viewItem(item) {
            // Handle view action
        },
        changePage(page) {
            this.currentPage = page;
        }
    }
};
</script>