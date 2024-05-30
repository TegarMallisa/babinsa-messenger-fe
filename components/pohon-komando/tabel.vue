<template>
    <div>
        <!-- konten -->
        <div class="rounded-lg border bg-card mt-5">
            <div class="sm:flex sm:items-center p-5">
                <div class="mb-4">
                    <span class="font-semibold text-[18px] pr-3">Data Pohon Komando</span>

                </div>
                <div class="relative ml-auto mb-4">
                    <input type="text" v-model="searchTerm" placeholder="Search"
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
                        <tr v-for="(item, index) in data" :key="index">
                            <td class="px-6 py-4 text-[14px] whitespace-nowrap">{{ (currentPage - 1) * pageSize + index
                                + 1 }}</td>
                            <td
                                class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]">
                                {{
                                    item.akun_personil }}
                            </td>
                            <td
                                class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]">
                                {{
                                    item.nama_dapil
                                }}</td>
                            <td
                                class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]">
                                {{
                                    item.wilayah_kerja }}
                            </td>
                            <td class="flex px-5 py-4 whitespace-nowrap justify-end">

                                <button @click="" class="">
                                    <Icon name="heroicons:arrow-path-rounded-square"
                                        class="h-5 w-5 text-muted-foreground text-purple-600 hover:text-purple-900" />
                                </button>
                                <button @click="showModalDelete(item)" class="ml-5">
                                    <Icon name="heroicons:trash"
                                        class="h-5 w-5 text-muted-foreground text-red-600 hover:text-red-900" />
                                </button>
                                <button @click="showModalForm(item.id_personil, submitFormEdit)" class="ml-5">
                                    <Icon name="heroicons:pencil"
                                        class="h-5 w-5 text-muted-foreground text-orange-600 hover:text-orange-900" />
                                </button>
                                <button @click="showModalDetail(item.id_personil)" class="ml-5">
                                    <Icon name="heroicons:eye"
                                        class="h-5 w-5 text-muted-foreground text-blue-400 hover:text-blue-700" />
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
                    <p class="mb-4">Apakah Anda yakin ingin menghapus anggota ini? Tindakan ini tidak dapat dibatalkan.
                    </p>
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
        <div v-if="showFormModal" class="fixed inset-0 overflow-y-auto flex items-center justify-center z-10">
            <!-- Latar belakang abu-abu -->
            <div class="bg-gray-200 bg-opacity-75 transition-opacity fixed inset-0 z-40" @click="closeModalForm"
                aria-hidden="true"></div>

            <!-- Konten modal -->
            <div class="bg-white rounded-lg max-w-md w-full text-center z-50">
                <div class="bg-gray-50 flex flex-col px-4 py-3">
                    <div class=" rounded-lg flex justify-between items-center">
                        <h2 class="text-lg font-semibold text-gray-900" id="modal-title">Edit Wilayah Militer</h2>
                        <button @click="closeModalForm" class="text-gray-500 hover:text-gray-700">
                            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M6 18L18 6M6 6l12 12"></path>
                            </svg>
                        </button>
                    </div>

                    <span class="text-left text-[12px]">Lengkapi form pengisian wilayah militer</span>
                </div>
                <div class="block mt-4 pl-4 bg-red-300 p-2 mb-4 rounded-lg mr-4 ml-4" v-if="errorMessage">
                    <span class="text-white text-[14px]">{{ errorMessage }}</span>
                </div>
                <div class="px-4 py-3 sm:px-6 max-h-[610px] w-full overflow-y-auto z-40">
                    <div class="mb-10">
                        <label class="block text-sm text-left font-medium text-gray-700 mb-2">Upload Foto</label>
                        <div class="flex items-center space-x-4">
                            <!-- Preview Foto -->
                            <img v-if="!imagePreview || imagePreview == '' || imagePreview == '-'"
                                src="/public/account.svg" alt="error"
                                class="h-[64px] w-[64px] bg-gray-200 rounded-full flex-shrink-0">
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
                            <multiselect v-model="selectedSatuanMiliter" tag-placeholder="Pilih Satuan Militer"
                                placeholder="Pilih Satuan Militer" label="wilayah" track-by="kode"
                                :options="dropdownSatuanMiliter" :multiple="false" :taggable="true" @tag="addTag">
                            </multiselect>
                        </div>


                        <label for="atasan" class="block text-left text-[14px] pb-2 pt-4">Pilih Atasan</label>
                        <div class="relative">
                            <multiselect v-model="selectAtasan" tag-placeholder="Pilih Atasan"
                                placeholder="Pilih Atasan" label="nama" track-by="id_wilayah_kerja"
                                :options="dropdownAtasan" :multiple="false" :taggable="true" @tag="addTag">
                            </multiselect>
                        </div>

                        <label class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4">No. ID
                            Personel</label>
                        <input v-model="personnelId" type="text"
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

                        <label for="daerah-militer" class=" block text-left text-[14px] pb-2 pt-4">Pilih Wilayah
                            Militer</label>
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

        <!-- Modal Detail -->
        <div v-if="showDetailUser" class="fixed inset-0 overflow-y-auto flex items-center justify-center z-50">
            <div class="bg-gray-200 bg-opacity-75 transition-opacity fixed inset-0 z-40" @click="closeModalDetail"
                aria-hidden="true">
            </div>


            <div class="flex item-center z-50 md:w-[400px]">
                <div class="bg-white rounded-lg p-4 max-w-md w-full text-center">
                    <div class="bg-gray-50 px-4 py-3 rounded-lg flex justify-between items-center">
                        <h2 class="text-lg font-semibold text-gray-900" id="modal-title">Detail Personel</h2>
                        <button @click="closeModalDetail" class="text-gray-500 hover:text-gray-700">
                            <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                                    d="M6 18L18 6M6 6l12 12">
                                </path>
                            </svg>
                        </button>
                    </div>

                    <div class="m-4">
                        <div class="flex justify-center items-center">
                            <img v-if="detailData.gambar == '' || detailData.gambar == '-'" src="/public/account.svg"
                                alt="error" class="h-[64px] w-[64px] bg-gray-200 rounded-full flex-shrink-0">
                            <img v-else :src="detailData.gambar" alt="error"
                                class="h-[64px] w-[64px] bg-gray-200 rounded-full flex-shrink-0">
                        </div>
                        <div class="relative mt-2">
                            <div class="m-2">
                                <span class="text-xl font-bold">{{ detailData.nama_lengkap }}</span>
                            </div>
                            <div class="mb-6">
                                <span class="text-l">IDPersonel</span>
                                &nbsp;
                                <span class="text-l">{{ detailData.noregis_personil }}</span>
                            </div>
                            <hr>
                            <div class="flex m-2">
                                <span class="w-full md:w-1/2 text-l text-left">Atasan</span>
                                <span class="w-full md:w-1/2 text-l text-left">{{ detailData.atasan.nama }}</span>
                            </div>
                            <hr>
                            <div class="flex m-2">
                                <span class="w-full md:w-1/2 text-l text-left">Wilayah Kerja</span>
                                <span class="w-full md:w-1/2 text-l text-left">{{ gabungData(detailData.wilayah_kerja)
                                    }}</span>
                            </div>
                            <hr>
                            <div class="flex m-2">
                                <span class="w-full md:w-1/2 text-l text-left">No.Handphone</span>
                                <span class="w-full md:w-1/2 text-l text-left">{{ detailData.no_hp }}</span>
                            </div>
                            <hr>
                            <div class="flex m-2">
                                <span class="w-full md:w-1/2 text-l text-left">Email</span>
                                <span
                                    class="w-full md:w-1/2 text-l text-left whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]">{{
                                        detailData.email }}</span>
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
                        <button @click="showModalForm(itemToShow, submitFormEdit)"
                            class="w-full bg-orange-500 text-white font-semibold px-4 py-2 rounded-md ml-2">
                            <Icon name="heroicons:pencil" class="h-5 w-5 text-muted-foreground text-white" />
                            Edit
                        </button>
                    </div>
                </div>
            </div>
        </div>

        <!-- Modal Sukses -->
        <SuccessModal v-if="showSuccessModal" :successMessage="successMessage"
            :successDescription="successDescription" />


    </div>
</template>
<style src="vue-multiselect/dist/vue-multiselect.css"></style>
<script>
import Multiselect from 'vue-multiselect'
export default {
    components: {
        Multiselect
    },
    data() {
        return {
            dataPohon: useDataFetch(),
            data: {},
            currentPage: 1,
            pageSize: 10,


            satuan_militer: '',
            atasan: "",

            searchTerm: '',
            showDeleteModal: false,
            itemToDelete: null,
            itemToShow: null,
            showFormModal: false,
            showDetailUser: false,
            showSuccessModal: false,
            submitForm: null,
            successMessage: "",
            successDescription: "",
            errorMessage: "",

            typeData: "all",
            totalPages: 0,

            dropdownSatuanMiliter: [],
            dropdownAtasan: [],
            dropdownWilayahMiliter: [],

            selectAtasan: [],
            selectedWilayahMiliter: [],
            selectedSatuanMiliter: [],
            defaultSatuanMiliter: [],
            personnelId: '',
            fullName: '',
            email: '',
            phoneNumber: '',
        };
    },
    async created() {
        await this.paginatedData()
    },
    watch: {
        async searchTerm(newVal) {
            this.searchFunction()
        },
        async selectedSatuanMiliter(newVal) {
            this.dropatasan()
            this.dropwilayah()
        },

    },
    methods: {
        addTag(newTag) {
            const tag = {
                name: newTag,
                code: newTag.substring(0, 2) + Math.floor((Math.random() * 10000000))
            }
            this.options.push(tag)
            this.value.push(tag)
        },
        async searchFunction() {
            if (this.searchTerm.trim() !== '') {
                this.typeData = 'search'
                this.currentPage = 1
                await this.paginatedData()
            } else {
                this.typeData = 'all'
                await this.paginatedData()
            }
        },
        async paginatedData() {
            if (this.typeData == 'all') {
                var data = await this.fetchData(this.currentPage.toString())
                this.data = data.filter(item => { return item })
            } else if (this.typeData == 'search') {
                var reqBody = {
                    search: this.searchTerm,
                    index: this.currentPage,
                }
                const { data } = await this.dataPohon.fetchSearchPohon(reqBody)
                if (data._rawValue) {
                    this.data = data.value.res.data.filter(item => { return item })


                    var dataLength = data._rawValue.res.totalData
                    this.totalPages = Math.ceil(dataLength / 10)

                } else {
                    var dataKosong = []
                    this.data = dataKosong.filter(item => { return item })

                    var dataLength = 0
                    this.totalPages = 1

                }
            }
        },

        async fetchData(page) {
            const data = await this.dataPohon.fetchDataPohon(page)
            var dataLength = data._rawValue.res.totalData
            this.totalPages = Math.ceil(dataLength / 10)
            return this.dataPohon.dataTabelPohon.res.data
        },

        async satuanMiliter() {
            const { data, error } = await this.dataPohon.fetchDropdownSatuanMiliter()
            return data._rawValue.res.data
        },

        async dropatasan() {

            const { data, error } = await this.dataPohon.fetchDropdownAtasan(this.selectedSatuanMiliter.kode)
            this.dropdownAtasan = data._rawValue.res.data
            if (this.selectedSatuanMiliter != this.defaultSatuanMiliter) {


                this.errorMessage = "Sesuaikan lagi data atasan dan wilayah militer"
                setTimeout(() => {
                    this.errorMessage = "";
                }, 3000);

                this.selectAtasan = []
            }
        },

        async dropwilayah() {
            const { data, error } = await this.dataPohon.fetchDropdownWilayahMiliter(this.selectedSatuanMiliter.kode)
            if (data._rawValue != null) {
                this.dropdownWilayahMiliter = data._rawValue.res.wilayah_kerja;
                if (this.selectedSatuanMiliter != this.defaultSatuanMiliter) {

                    this.selectedWilayahMiliter = []
                }
            }
        },


        cariLevel(satuanMiliter) {
            // Cari level berdasarkan daerah militer yang diinputkan
            const inputSatuanMiliter = satuanMiliter.toUpperCase();
            const data = this.daerahMiliter.find(item => item.dropdownSatuanMiliter.toUpperCase() === inputSatuanMiliter);
            if (data) {
                return data.level;
            } else {
                return '';
            }

        },
        gabungData(data) {
            return data.map(item => item.nama.charAt(0).toUpperCase() + item.nama.slice(1)).join(', ')
        },


        async nextPage() {
            this.currentPage++;
            await this.paginatedData()
        },
        async prevPage() {
            this.currentPage--;
            await this.paginatedData()
        },
        async changePage(page) {
            this.currentPage = page;
            await this.paginatedData()
        },


        // menampilkan modal delete
        showModalDelete(item) {
            console.log(item)
            this.showDetailUser = false;
            this.itemToDelete = item;
            this.showDeleteModal = true;
        },
        // Metode untuk menutup modal
        closeModal() {
            this.showDeleteModal = false; // Sembunyikan modal
            this.itemToDelete = null; // Reset item yang akan dihapus
        },
        // Metode untuk mengkonfirmasi penghapusan
        async deleteConfirmed() {
            if (this.itemToDelete) {
                const { data, error } = await this.dataPohon.deletePersonel(this.itemToDelete.id_personil)
                console.log(data)
                console.log(error)
                if (data._rawValue) {
                    await this.paginatedData()
                    this.selectedItem = null;
                    this.showDeleteModal = false;
                    this.successMessage = "Berhasil Dihapus";
                    this.successDescription = "Anda berhasil menghapus Personel";
                    this.showSuccessModal = true;
                    setTimeout(() => {
                        this.showSuccessModal = false;
                    }, 2000);
                }
            }
        },

        async showModalForm(id_personil, submitForm) {
            console.log("Form Edit")
            this.dropdownSatuanMiliter = await this.satuanMiliter()
            this.submitForm = submitForm;
            this.itemToShow = id_personil;


            const data = await this.detail(id_personil)

            this.imagePreview = data.gambar
            this.selectedSatuanMiliter = data.daerah_militer
            this.defaultSatuanMiliter = data.daerah_militer

            this.selectAtasan = data.atasan
            this.selectedWilayahMiliter = data.wilayah_kerja


            this.atasan = data.nama_atasan
            this.personnelId = data.noregis_personil
            this.fullName = data.nama_lengkap
            this.email = data.email
            this.phoneNumber = data.no_hp

            this.showDetailUser = false;
            this.showFormModal = true;
        },


        async detail(uid) {
            const data = await this.dataPohon.fetchDetailTabelPohon(uid)
            return data._rawValue.res.data
        },
        closeModalForm() {
            this.showFormModal = false;
        },
        handleFileChange(event) {
            this.foto = event.target.files[0];
        },

        async submitFormEdit() {
            var wilayahKerja = [];

            if (this.selectedWilayahMiliter != []) {
                this.selectedWilayahMiliter.forEach(item => {
                    wilayahKerja.push(item.id_wilayah_kerja);
                });
            }

            console.log("wilayah kerja", this.selectedWilayahMiliter)
            console.log("wilayah atasan", this.selectAtasan.id_personil)

            var reqBody = {
                noregis_personil: this.personnelId,
                nama: this.fullName,
                email: this.email,
                no_hp: this.phoneNumber,
                id_daerah_militer: this.selectedSatuanMiliter.kode,
                id_wilayah_kerja: wilayahKerja,
                id_atasan: this.selectAtasan.id_personil,
                gambar: "",
            }
            console.log("cek data req body", reqBody)

            const { data, error } = await this.dataPohon.editDataPohon(this.itemToShow, reqBody)
            if (data._rawValue) {

                this.closeModalForm()
                await this.paginatedData()

                this.successMessage = "Berhasil Disimpan";
                this.successDescription = "Anda berhasil memperbarui data";
                this.showSuccessModal = true;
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


        async showModalDetail(id_personil) {
            const data = await this.detail(id_personil)
            this.detailData = data
            console.log(this.detailData)
            this.itemToShow = id_personil; // Simpan item yang akan dihapus
            this.showDetailUser = true; // Tampilkan modal
        },
        // Metode untuk menutup modal
        closeModalDetail() {
            this.showDetailUser = false; // Sembunyikan modal
            this.itemToShow = null; // Reset item yang akan ditampilkan
        },





    }
};
</script>