<template>
  <div>
    <!-- Address -->
    <Address
      :menu="'Pelaporan Personel'"
      :pathSubMenu="'/pelaporan-personel/manajemen-babinsa'"
      :subMenu="'Manajemen Babinsa'"
    />

    <!-- Judul Halaman -->
    <div class="mt-4 sm:flex sm:justify-between items-center">
      <!-- Bagian Judul -->
      <div class="mb-5">
        <span class="text-[30px] font-semibold">Manajemen Babinsa</span>
      </div>

      <!-- Bagian Tombol -->
      <div class="mb-5">
        <button
          class="bg-white font-semibold p-2 pl-5 h-[44px] ext-[16px] rounded-lg border shadow mr-3"
          @click="downloadPersonil"
        >
          Download
          <Icon
            name="heroicons:chevron-down"
            class="h-5 w-5 mr-2 text-muted-foreground"
          />
        </button>

        <button
          @click="showModalForm(null, submitFormAdd, 'Tambah Anggota')"
          class="bg-gradient-to-tr from-[#095C37] to-[#099250] hover:from-[#095C37] hover:to-[#095C37] shadow-inner text-white font-semibold p-2 pr-4 pl-4 h-[44px] ext-[16px] rounded-lg border"
        >
          <Icon
            name="heroicons:plus"
            class="h-5 w-5 text-white text-muted-foreground"
          />
          Akun
        </button>
      </div>
    </div>

    <!-- Filter -->
    <div class="rounded-lg border bg-card p-5">
      <span class="text-[14px] text-red-600" v-if="filteredData">{{
        msgFilter
      }}</span>
      <div class="flex items-center justify-center">
        <div class="flex flex-wrap items-center justify-between w-full">
          <!-- Input 1: Periode Laporan -->
          <div class="w-full md:w-1/5 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="periode-laporan" class="block text-[14px] mb-1"
              >Periode Laporan</label
            >
            <DatePicker v-model="date" />
          </div>

          <!-- Input 2: Daerah Militer -->
          <div class="w-full md:w-1/5 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="daerah-militer" class="block text-[14px] mb-1"
              >Daerah Militer</label
            >
            <div class="relative">
              <select
                id="daerah-militer"
                v-model="filterDaerahMiliter"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem"
              >
                <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Daerah Militer</option>
                <option v-for="(item, index) in daerahMiliter" :key="index">
                  {{ item.daerah_militer }}
                </option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div
                class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none"
              >
                <Icon
                  name="heroicons:chevron-down"
                  class="h-5 w-5 text-black"
                />
              </div>
            </div>
          </div>

          <!-- Input 3: Jabatan -->
          <div class="w-full md:w-1/5 mb-4 md:mb-0 pr-4 flex-grow relative">
            <label for="Jabatan" class="block text-[14px] mb-1"
              >Jenis Jabatan</label
            >
            <div class="relative">
              <select
                id="Jabatan"
                v-model="filterJabatan"
                class="w-full py-2 border h-[44px] text-[16px] rounded-lg pl-4 pr-10 appearance-none"
                style="padding-right: 2.5rem"
              >
                <!-- Menambahkan padding-right -->
                <option disabled selected>Pilih Jabatan</option>
                <option v-for="(item, index) in jabatan" :key="index">
                  {{ item }}
                </option>
                <!-- Tambahkan opsi dropdown sesuai kebutuhan -->
              </select>
              <div
                class="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none"
              >
                <Icon
                  name="heroicons:chevron-down"
                  class="h-5 w-5 text-black"
                />
              </div>
            </div>
          </div>

          <div class="mb-4 mt-7 md:mb-0">
            <button
              @click="filteredData"
              class="mr-2 bg-gradient-to-tr from-[#095C37] to-[#099250] hover:from-[#095C37] hover:to-[#095C37] shadow-inner text-white py-2 px-4 h-[44px] text-[16px] rounded-lg ml-auto"
            >
              Tampilkan
            </button>
            <button
              @click="clearFilter"
              v-if="buttonClearFilter"
              class="bg-red-500 hover:bg-red-800 shadow-inner text-white py-2 px-4 h-[44px] text-[16px] rounded-lg ml-auto"
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Konten -->
    <div class="rounded-lg border bg-card mt-5">
      <!-- Judul Tabel -->
      <div class="sm:flex sm:items-center p-5">
        <div class="mb-4">
          <span class="font-semibold text-[18px] pr-3">Daftar Anggota</span>
          <span class="bg-green-100 p-1 text-green-900 rounded-xl text-[12px]"
            >{{ totalData }} Akun</span
          >
        </div>
        <div class="relative ml-auto mb-4">
          <input
            type="text"
            v-model="searchTerm"
            placeholder="Search"
            class="border rounded-lg p-1 text-[16px] py-2 pl-8"
          />
          <div
            class="absolute top-0 left-2 flex items-center h-full text-gray-400"
          >
            <Icon
              name="heroicons:magnifying-glass"
              class="h-5 w-5 mr-2 text-muted-foreground"
            />
          </div>
        </div>
      </div>

      <!-- Tabel -->
      <div class="pt-1 overflow-auto">
        <table class="min-w-full divide-y bg-white">
          <thead class="bg-gray-50">
            <tr>
              <th
                scope="col"
                class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider"
              >
                No
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider"
              >
                Akun Personel
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider"
              >
                Jabatan
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider"
              >
                Daerah Militer
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider"
              >
                Atasan
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider"
              >
                Tanggal Dibuat
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider"
              >
                Status
              </th>
              <th
                scope="col"
                class="px-6 py-3 text-left text-[12px] font-medium text-gray-500 tracking-wider"
              ></th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="(item, index) in data" :key="index">
              <td class="px-6 py-4 text-[14px] whitespace-nowrap">
                {{ (currentPage - 1) * pageSize + index + 1 }}
              </td>
              <td
                class="flex px-6 py-4 whitespace-nowrap overflow-hidden overflow-ellipsis"
              >
                <img
                  v-if="item.gambar == '-'"
                  src="/public/account.svg"
                  alt="error"
                  class="h-[40px] w-[40px] mr-3 rounded-full"
                />
                <img
                  v-if="item.gambar && item.gambar != '-'"
                  :src="item.gambar"
                  alt="error"
                  class="h-[40px] w-[40px] mr-3 rounded-full"
                />
                <div class="flex flex-col pl-2">
                  <span class="text-[14px] font-bold">{{ item.nama }}</span>
                  <span class="text-[14px]">{{ item.noregis_personil }}</span>
                </div>
              </td>
              <td
                class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]"
              >
                {{ item.jabatan }}
              </td>
              <td
                class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]"
              >
                {{ item.daerah_militer }}
              </td>
              <td
                class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]"
              >
                {{ item.atasan }}
              </td>
              <td
                class="px-6 py-4 text-[14px] whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]"
              >
                {{ item.tgl_dibuat }}
              </td>
              <td
                class="px-6 py-4 whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]"
              >
                <span
                  :class="{
                    'bg-green-100 text-green-900': item.status === 'Aktif',
                    'bg-red-100 text-red-900': item.status == 'Nonaktif',
                  }"
                  class="p-1 pl-3 pr-3 rounded-xl text-[12px]"
                >
                  {{ item.status }}
                </span>
              </td>
              <td class="flex justify-end px-5 py-4 whitespace-nowrap">
                <button @click="showModalDelete(item)" class="">
                  <Icon
                    name="heroicons:trash"
                    class="h-5 w-5 text-muted-foreground text-red-600 hover:text-red-900"
                  />
                </button>
                <button
                  @click="
                    showModalForm(
                      item.id_personil,
                      submitFormEdit,
                      'Edit Anggota'
                    )
                  "
                  class="ml-5"
                >
                  <Icon
                    name="heroicons:pencil"
                    class="h-5 w-5 text-muted-foreground text-orange-600 hover:text-orange-900"
                  />
                </button>
                <button @click="showModalDetail(item.id_personil)" class="ml-5">
                  <Icon
                    name="heroicons:eye"
                    class="h-5 w-5 text-muted-foreground text-blue-400 hover:text-blue-900"
                  />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Data Kosong -->
      <div class="flex justify-center w-full text-gray-600">
        <span v-if="!data.length" class="text-[14px] text-center"
          >Data tidak ditemukan</span
        >
      </div>

      <!-- Pagination -->
      <div class="flex justify-between p-4">
        <button
          @click="prevPage"
          :disabled="currentPage === 1"
          class="bg-white border h-[36px] w-[114px] text-[14px] border-gray-300 hover:bg-gray-300 px-3 py-1 rounded-md mr-2"
        >
          <Icon
            name="heroicons:arrow-left"
            class="h-5 w-5 text-muted-foreground"
          />
          Previous
        </button>
        <div>
          <button
            v-for="page in totalPages"
            :key="page"
            class="mr-2"
            :class="{
              'bg-green-100 text-[14px] rounded p-1 text-green-800':
                currentPage === page,
            }"
            @click="changePage(page)"
          >
            {{ page }}
          </button>
        </div>
        <div>
          <button
            @click="nextPage"
            :disabled="currentPage >= totalPages"
            class="bg-white border h-[36px] w-[88px] text-[14px] border-gray-300 hover:bg-gray-300 px-3 py-1 rounded-md"
          >
            Next
            <Icon
              name="heroicons:arrow-right"
              class="h-5 w-5 text-muted-foreground"
            />
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Delete -->
    <div
      v-if="showDeleteModal"
      class="fixed inset-0 overflow-y-auto flex items-center justify-center z-50"
    >
      <div
        class="bg-gray-200 bg-opacity-75 transition-opacity fixed inset-0 z-40"
        @click="closeModal"
        aria-hidden="true"
      ></div>

      <div class="flex item-center z-50">
        <!-- Pastikan z-index lebih tinggi dari lapisan abu-abu -->
        <div class="bg-white rounded-lg p-8 max-w-md w-full text-center">
          <div class="flex justify-center mb-4">
            <img src="/public/alert.svg" alt="delete-icon" />
          </div>
          <h2 class="text-xl font-semibold mb-4">Hapus Anggota</h2>
          <p class="mb-4">
            Apakah Anda yakin ingin menghapus anggota ini? Tindakan ini tidak
            dapat dibatalkan.
          </p>
          <div class="flex justify-center">
            <button
              @click="deleteConfirmed"
              class="w-full bg-red-600 text-white font-semibold px-4 py-2 rounded-md mr-2"
            >
              Hapus
            </button>
            <button
              @click="closeModal"
              class="w-full bg-white border-2 text-gray-800 font-semibold px-4 py-2 rounded-md ml-2"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Form -->
    <div
      v-if="showFormModal"
      class="fixed inset-0 overflow-y-auto flex items-center justify-center z-10"
    >
      <!-- Latar belakang abu-abu -->
      <div
        class="bg-gray-200 bg-opacity-75 transition-opacity fixed inset-0 z-40"
        @click="closeModalForm"
        aria-hidden="true"
      ></div>

      <!-- Konten modal -->
      <div class="bg-white rounded-lg max-w-md w-full text-center z-50">
        <div
          class="bg-gray-50 px-4 py-3 rounded-lg flex justify-between items-center"
        >
          <h2 class="text-lg font-semibold text-gray-900" id="modal-title">
            {{ formType }}
          </h2>
          <button
            @click="closeModalForm"
            class="text-gray-500 hover:text-gray-700"
          >
            <svg
              class="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>
        <div
          class="block mt-4 pl-4 bg-red-300 p-2 mb-4 rounded-lg mr-4 ml-4"
          v-if="errorMessage"
        >
          <span class="text-white text-[14px]">{{ errorMessage }}</span>
        </div>
        <div
          class="px-4 py-3 sm:px-6 max-h-[610px] w-full overflow-y-auto z-40"
        >
          <div class="mb-10">
            <label
              class="block text-sm text-left font-medium text-gray-700 mb-2"
              >Upload Foto</label
            >
            <div class="flex items-center space-x-4">
              <!-- Preview Foto -->
              <img
                v-if="
                  !imagePreview || imagePreview == '' || imagePreview == '-'
                "
                src="/public/account.svg"
                alt="error"
                class="h-[64px] w-[64px] bg-gray-200 rounded-full flex-shrink-0"
              />
              <img
                v-else="imagePreview != ''"
                :src="imagePreview"
                alt="error"
                class="h-[64px] w-[64px] bg-gray-200 rounded-full flex-shrink-0 border shadow-md"
              />
              <input
                type="file"
                @change="previewImage"
                ref="fileInput"
                class="hidden"
              />
              <button
                @click="$refs.fileInput.click()"
                class="text-sm h-[44px] w-[158px] text-[16px] border border-spacing-1 hover:bg-gray-100 rounded-lg shadow font-semibold"
              >
                <Icon
                  name="heroicons:cloud-arrow-up"
                  class="h-5 w-5 text-black mr-3"
                />Upload Foto
              </button>
            </div>

            <label
              for="daerah-militer"
              class="block text-left text-[14px] pb-2 pt-4"
              >Pilih Satuan Militer</label
            >
            <div class="relative">
              <multiselect
                v-model="wilayah_militer"
                tag-placeholder="Pilih Satuan Militer"
                placeholder="Pilih Satuan Militer"
                label="wilayah"
                track-by="kode"
                :options="dropdownSatuanMiliter"
                :multiple="false"
                :taggable="true"
                @tag="addTag"
              >
              </multiselect>
            </div>

            <label for="atasan" class="block text-left text-[14px] pb-2 pt-4"
              >Pilih Atasan</label
            >
            <div class="relative">
              <multiselect
                v-model="atasan"
                tag-placeholder="Pilih Atasan"
                placeholder="Pilih Atasan"
                label="nama"
                track-by="id_wilayah_kerja"
                :options="dropdownAtasan"
                :multiple="false"
                :taggable="true"
                @tag="addTag"
              >
              </multiselect>
            </div>

            <label
              v-if="formType === 'Edit Anggota'"
              for="status"
              class="block text-left text-[14px] pb-2 pt-4"
              >Status</label
            >
            <div v-if="formType === 'Edit Anggota'" class="relative">
              <multiselect
                v-model="status"
                tag-placeholder="Pilih Status"
                placeholder="Pilih Status"
                :options="dropdownStatus"
                :multiple="false"
                :taggable="true"
                @tag="addTag"
              >
              </multiselect>
            </div>
            <label for="jabatan" class="block text-left text-[14px] pb-2 pt-4"
              >Jabatan</label
            >
            <div class="relative">
              <multiselect
                v-model="jabatanForm"
                tag-placeholder="Pilih Jabatan"
                placeholder="Pilih Jabatan"
                :options="jabatan"
                :multiple="false"
                :taggable="true"
                @tag="addTag"
              >
              </multiselect>
            </div>

            <label
              v-if="formType === 'Tambah Anggota'"
              class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4"
              >Username</label
            >
            <input
              v-if="formType === 'Tambah Anggota'"
              v-model="username"
              type="text"
              placeholder="Masukan Username"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2"
            />

            <label
              class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4" 
              >No. ID Personel</label
            >
            <input
              v-model="personnelId"
              type="text"
              maxlength="9"
              placeholder="Masukan NO. ID Personel"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2"
            />

            <label
              class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4"
              >NIK</label
            >
            <input
              v-model="nik"
              type="text"
              maxlength="16"
              placeholder="Masukan NIK"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2"
            />

            <label
              class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4"
              >Nama Lengkap</label
            >
            <input
              v-model="fullName"
              type="text"
              placeholder="Masukan Nama Lengkap"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2"
            />

            <label
              class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4"
              >Email</label
            >
            <input
              v-model="email"
              type="email"
              placeholder="Masukan Email"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2"
            />

            <label
              class="block text-sm text-left font-medium text-gray-700 pb-2 pt-4"
              >No. Handphone</label
            >
            <input
              v-model="phoneNumber"
              type="text"
              maxlength="13"
              placeholder="Masukan No. Handphone"
              class="block w-full border focus:ring-indigo-500 focus:border-indigo-500 rounded-md shadow-sm p-2"
            />

            <label
              for="daerah-militer"
              class="block text-left text-[14px] pb-2 pt-4"
              >Pilih Wilayah Militer</label
            >
            <multiselect
              v-model="selectedWilayahMiliter"
              tag-placeholder="Pilih Wilayah Militer"
              placeholder="Cari Wilayah Militer"
              label="nama"
              track-by="id_wilayah_kerja"
              :options="dropdownWilayahMiliter"
              :multiple="true"
              :taggable="true"
              @tag="addTag"
            >
            </multiselect>
          </div>
        </div>

        <div
          class="bg-gray-50 px-4 py-3 sm:px-6 flex justify-end rounded-lg z-20"
        >
          <button
            @click="closeModalForm"
            class="w-full mr-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-50"
          >
            Cancel
          </button>
          <button
            @click="submitForm"
            class="w-full px-4 py-2 text-sm font-medium text-white bg-[#095C37] hover:bg-[#099250] border border-transparent rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-50"
          >
            Simpan
          </button>
        </div>
      </div>
    </div>

    <!-- Modal Detail -->
    <div
      v-if="showDetailUser"
      class="fixed inset-0 overflow-y-auto flex items-center justify-center z-50"
    >
      <div
        class="bg-gray-200 bg-opacity-75 transition-opacity fixed inset-0 z-40"
        @click="closeModalDetail"
        aria-hidden="true"
      ></div>

      <div class="flex item-center z-50 md:w-[400px]">
        <div class="bg-white rounded-lg p-4 max-w-md w-full text-center">
          <div
            class="bg-gray-50 px-4 py-3 rounded-lg flex justify-between items-center"
          >
            <h2 class="text-lg font-semibold text-gray-900" id="modal-title">
              Detail Akun
            </h2>
            <button
              @click="closeModalDetail"
              class="text-gray-500 hover:text-gray-700"
            >
              <svg
                class="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              </svg>
            </button>
          </div>

          <div class="m-4">
            <div class="flex justify-center items-center">
              <img
                v-if="detailData.gambar == '' || detailData.gambar == '-'"
                src="/public/account.svg"
                alt="error"
                class="h-[64px] w-[64px] bg-gray-200 rounded-full flex-shrink-0"
              />
              <img
                v-else
                :src="detailData.gambar"
                alt="error"
                class="h-[64px] w-[64px] bg-gray-200 rounded-full flex-shrink-0"
              />
            </div>
            <div class="relative mt-2">
              <div class="m-2">
                <span class="text-xl font-bold">{{
                  detailData.nama_lengkap
                }}</span>
              </div>
              <div class="mb-6">
                <span class="text-l">IDPersonel</span>
                &nbsp;
                <span class="text-l">{{ detailData.noregis_personil }}</span>
              </div>
              <div class="flex m-2">
                <span class="w-full md:w-1/2 text-l text-left">NIK</span>
                <span class="w-full md:w-1/2 text-l text-left">{{
                  detailData.nik
                }}</span>
              </div>
              <hr />
              <div class="flex m-2">
                <span class="w-full md:w-1/2 text-l text-left">Atasan</span>
                <span class="w-full md:w-1/2 text-l text-left">{{
                  detailData.atasan.nama
                }}</span>
              </div>
              <hr />
              <div class="flex m-2">
                <span class="w-full md:w-1/2 text-l text-left"
                  >Wilayah Kerja</span
                >
                <span class="w-full md:w-1/2 text-l text-left">
                  <span v-for="(item, index) in detailData.wilayah_kerja"
                    >{{ item.nama
                    }}<span v-if="index !== detailData.wilayah_kerja.length - 1"
                      >,
                    </span></span
                  >
                </span>
              </div>
              <hr />
              <div class="flex m-2">
                <span class="w-full md:w-1/2 text-l text-left"
                  >No.Handphone</span
                >
                <span class="w-full md:w-1/2 text-l text-left">{{
                  detailData.no_hp
                }}</span>
              </div>
              <hr />
              <div class="flex m-2">
                <span class="w-full md:w-1/2 text-l text-left">Email</span>
                <span
                  class="w-full md:w-1/2 text-l text-left whitespace-nowrap overflow-hidden overflow-ellipsis max-w-[8rem]"
                  >{{ detailData.email }}</span
                >
              </div>
              <hr class="mb-6" />
            </div>
          </div>

          <div class="flex justify-center">
            <button
              @click="showModalDelete(itemToShow)"
              class="w-full bg-red-600 text-white font-semibold px-4 py-2 rounded-md mr-2"
            >
              <Icon
                name="heroicons:trash"
                class="h-5 w-5 text-muted-foreground text-white"
              />
              Hapus
            </button>
            <button
              @click="showModalForm(itemToShow, submitFormEdit, 'Edit Anggota')"
              class="w-full bg-orange-500 text-white font-semibold px-4 py-2 rounded-md ml-2"
            >
              <Icon
                name="heroicons:pencil"
                class="h-5 w-5 text-muted-foreground text-white"
              />
              Edit
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Sukses -->
    <SuccessModal
      v-if="showSuccessModal"
      :successMessage="successMessage"
      :successDescription="successDescription"
    />
  </div>
</template>
<style src="vue-multiselect/dist/vue-multiselect.css"></style>
<script>
import Multiselect from "vue-multiselect";

definePageMeta({
  middleware: ["auth"],
});
export default {
  components: {
    Multiselect,
  },
  data() {
    return {
      wilayah_militer: [],
      defaultWilayahMiliter: [],
      selectedWilayahMiliter: [],
      atasan: [],

      dropdownSatuanMiliter: [],
      dropdownAtasan: [],
      dropdownWilayahMiliter: [],
      dropdownStatus: ["Aktif", "Nonaktif"],

      errorMessage: "",

      buttonClearFilter: false,
      paginatedDataLoaded: false,
      msgFilter: "",
      filterDaerahMiliter: "Pilih Daerah Militer",
      filterJabatan: "Pilih Jabatan",

      date: [],
      personel: useDataFetch(),

      imagePreview: "",
      personnelId: "",
      nik: "",
      fullName: "",
      email: "",
      phoneNumber: "",
      status: "",
      username: "",
      jabatanForm: "",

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

      formType: "",

      data: {},

      detailData: [],
      typeData: "all",

      totalData: "",

      jabatan: [],
      daerahMiliter: [],

      currentPage: 1,
      pageSize: 10,
      searchTerm: "",

      totalPages: 0,
    };
  },
  async created() {
    // Memanggil API
    await Promise.all([
      this.personel.fetchJabatan(),
      this.personel.fetchDaerahMiliter(),
    ]);
    this.jabatan = this.personel.dataJabatan.res.data;

    this.daerahMiliter = this.personel.dataDaerahMiliter.res.data;

    // this.data = await this.fetchDataPersonel(page)
    await this.paginatedData();
  },
  watch: {
    async searchTerm(newVal) {
      this.searchFunction();
    },
    async wilayah_militer(newVal) {
      this.dropatasan();
      this.dropwilayah();
    },
  },
  methods: {
    async satuanMiliter() {
      const { data, error } = await this.personel.fetchDropdownSatuanMiliter();

      console.log(data);
      return data.res.data;
    },

    async dropatasan() {
      const { data, error } = await this.personel.fetchDropdownAtasan(
        this.wilayah_militer.kode
      );
      this.dropdownAtasan = data.res.data;
      if (this.defaultWilayahMiliter != this.wilayah_militer) {
        this.atasan = [];
        if (this.formType == "Edit Anggota") {
          this.errorMessage = "Sesuaikan lagi data atasan dan wilayah militer";
          setTimeout(() => {
            this.errorMessage = "";
          }, 3000);
        }
      }
    },

    async dropwilayah() {
    try {
      const { data } = await this.personel.fetchDropdownWilayahMiliter(this.wilayah_militer.kode);
      if (data && data.res && data.res.wilayah_kerja) {
        this.dropdownWilayahMiliter = data.res.wilayah_kerja;
        if (this.defaultWilayahMiliter !== this.wilayah_militer) {
          this.selectedWilayahMiliter = [];
        }
      } else {
        console.warn("Wilayah militer data not found");
        this.dropdownWilayahMiliter = [];  // Mengosongkan dropdown jika data tidak ditemukan
      }
    } catch (error) {
      console.error("Error fetching wilayah militer:", error);
    }
  },


    async searchFunction() {
      if (this.searchTerm.trim() !== "") {
        this.typeData = "search";
        this.currentPage = 1;
        await this.paginatedData();
      } else {
        this.typeData = "all";
        await this.paginatedData();
      }
    },

    //Perbaikan methods filter manajemen-babinsa.vue
    async paginatedData() {
      if (this.typeData == "all") {
        var data = await this.fetchDataPersonel(this.currentPage.toString());

        this.data = data.filter((item) => {
          return item;
        });
      } else if (this.typeData == "filter") {
        this.currentPage = 1;
        if (
          this.filterJabatan == "Pilih Jabatan" &&
          this.filterDaerahMiliter == "Pilih Daerah Militer" &&
          this.date.length == 0
        ) {
          this.msgFilter = "pilih salah satu filter";
          setTimeout(() => {
            this.msgFilter = "";
          }, 1000);
        } else {
          var jabatan = "";
          var daerahMiliter = "";
          var startDate = formattedDate(this.date)[0];
          var endDate = formattedDate(this.date)[1];
          if (this.filterDaerahMiliter != "Pilih Daerah Militer") {
            daerahMiliter = this.cariLevel(this.filterDaerahMiliter);
          }
          if (this.filterJabatan != "Pilih Jabatan") {
            jabatan = this.filterJabatan;
          }
          var reqBody = {
            startDate: startDate,
            endDate: endDate,
            levelDaerahMiliter: daerahMiliter,
            jabatan: jabatan,
            index: this.currentPage,
          };
          try {
            const { data } = await this.personel.fetchFilterPersonel(reqBody);
            if (data && data.res && data.res.data) {
              this.data = data.res.data.filter((item) => item);
              var dataLength = data.res.datatampil;
              this.totalPages = Math.ceil(dataLength / this.pageSize);
              this.buttonClearFilter = true;
            } else {
              this.data = [];
              this.totalPages = 1;
              this.buttonClearFilter = false;
            }
          } catch (error) {
            console.error("Error fetching filtered data:", error);
            this.data = [];
            this.totalPages = 1;
          }
        }
      } else if (this.typeData === "search") {
        const reqBody = {
          search: this.searchTerm,
          index: this.currentPage,
        };
        try {
          const { data } = await this.personel.fetchSearchPersonel(reqBody);
          if (data && data.res && data.res.data) {
            this.data = data.res.data.filter((item) => item);
            const dataLength = data.res.datatampil;
            this.totalPages = Math.ceil(dataLength / this.pageSize);
          } else {
            this.data = [];
            this.totalPages = 1;
          }
        } catch (error) {
          console.error("Error fetching search data:", error);
          this.data = [];
          this.totalPages = 1;
        }
      }
    },

    async fetchDataPersonel(page) {
      const data = await this.personel.fetchPersonel(page);
      console.log("cek data", data);
      var dataLength = data.data.res.totalData;
      this.totalData = data.data.res.totalData;
      this.totalPages = Math.ceil(dataLength / 10);
      return data.data.res.data;
    },

    cariLevel(daerahMiliter) {
      // Cari level berdasarkan daerah militer yang diinputkan
      const inputDaerahMiliter = daerahMiliter.toUpperCase();
      const data = this.daerahMiliter.find(
        (item) => item.daerah_militer.toUpperCase() === inputDaerahMiliter
      );
      if (data) {
        return data.level;
      } else {
        return "";
      }
    },

    // filter data
    async clearFilter() {
      this.filterDaerahMiliter = "Pilih Daerah Militer";
      this.filterJabatan = "Pilih Jabatan";
      this.date = [];
      this.currentPage = 1;
      this.typeData = "all";
      await this.paginatedData();
      this.buttonClearFilter = false;
    },
    async filteredData() {
      this.typeData = "filter";
      await this.paginatedData();
    },

    resetPage() {
      this.currentPage = 1;
    },
    previewImage(event) {
      const file = event.target.files[0];
      if (file && file.type.includes("image")) {
        const reader = new FileReader();
        reader.onload = (e) => {
          this.imagePreview = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    },

    // menampilkan modal delete
    showModalDelete(item) {
      this.showDetailUser = false;
      this.itemToDelete = item.id_personil;
      this.showDeleteModal = true;
    },
    closeModal() {
      this.showDeleteModal = false;
      this.itemToDelete = null;
    },

    // Metode untuk mengkonfirmasi penghapusan
    async deleteConfirmed() {
      if (this.itemToDelete) {
        const { data, error } = await this.personel.deletePersonel(
          this.itemToDelete
        );
        if (data.data) {
          await this.paginatedData();
          this.closeModal();
          this.successMessage = "Berhasil Dihapus";
          this.successDescription = "Anda berhasil menghapus anggota";
          this.showSuccessModal = true;
          setTimeout(() => {
            this.showSuccessModal = false;
          }, 2000);
        }
      }
    },

    async nextPage() {
      this.currentPage++;
      await this.paginatedData();
      setTimeout(() => {
        this.paginatedData();
      }, 50);
    },
    async prevPage() {
      this.currentPage--;
      await this.paginatedData();
      setTimeout(() => {
        this.paginatedData();
      }, 50);
    },

    async showModalForm(id_personil, submitForm, formType) {
      this.formType = formType;
      this.dropdownSatuanMiliter = await this.satuanMiliter();
      this.submitForm = submitForm;
      this.formType = formType;
      this.itemToShow = id_personil;
      if (formType == "Tambah Anggota") {
        this.imagePreview = "";
        this.wilayah_militer = [];
        this.selectedWilayahMiliter = [];
        this.atasan = [];
        this.personnelId = "";
        this.nik = "";
        this.fullName = "";
        this.email = "";
        this.phoneNumber = "";

        this.showDetailUser = false;
        this.showFormModal = true;
      } else if (formType == "Edit Anggota") {
        const data = await this.detail(id_personil);
        const fetchh = data;

        this.imagePreview = data.gambar;
        this.selectedWilayahMiliter = data.wilayah_kerja;
        this.status = data.status;
        this.jabatanForm = data.jabatan;
        this.atasan = data.atasan;
        this.personnelId = data.noregis_personil;
        this.nik = data.nik;
        this.fullName = data.nama_lengkap;
        this.email = data.email;
        this.phoneNumber = data.no_hp;

        this.wilayah_militer = data.daerah_militer;
        this.defaultWilayahMiliter = data.daerah_militer;

        this.showDetailUser = false;
        this.showFormModal = true;
      }
    },
    closeModalForm() {
      this.showFormModal = false;
    },
    handleFileChange(event) {
      this.foto = event.target.files[0];
    },

    async submitFormEdit() {
      var wilayahKerja = [];
      if (this.selectedWilayahMiliter.length > 0) {
        this.selectedWilayahMiliter.forEach((item) => {
          wilayahKerja.push(item.id_wilayah_kerja);
        });
      }

      var reqBody = {
        noregis_personil: this.personnelId,
        nik: this.nik,
        nama: this.fullName,
        status: this.status,
        email: this.email,
        no_hp: this.phoneNumber,
        id_daerah_militer: this.wilayah_militer ? this.wilayah_militer.kode : null,
        id_wilayah_kerja: wilayahKerja,
        id_atasan: this.atasan ? this.atasan.id_personil : null,
        gambar: "-",
        jabatan: this.jabatanForm,
      };

      try {
        const { data } = await this.personel.editPersonel(this.itemToShow, reqBody);

        if (data && data.kode === "200") {
          await this.paginatedData();
          this.closeModalForm();

          // Set pesan sukses dan tampilkan success-modal
          this.successMessage = "Berhasil Disimpan";
          this.successDescription = "Anda berhasil memperbarui data";
          this.showSuccessModal = true;
          setTimeout(() => {
            this.showSuccessModal = false;
          }, 2000);
        } else {
          this.errorMessage = data.message || "Gagal menyimpan data, cek kembali formulir Anda.";
          setTimeout(() => {
            this.errorMessage = "";
          }, 1000);
        }
      } catch (error) {
        console.error("Error response:", error.response);
        this.errorMessage = error.response?.data?.message || "Terjadi kesalahan saat menyimpan data.";
        setTimeout(() => {
          this.errorMessage = "";
        }, 1000);
      }
    },

    async submitFormAdd() {
      var wilayahKerja = [];
      if (this.selectedWilayahMiliter.length > 0) {
        this.selectedWilayahMiliter.forEach((item) => {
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
      id_daerah_militer: this.wilayah_militer ? this.wilayah_militer.kode : null,
      id_wilayah_kerja: wilayahKerja,
      id_atasan: this.atasan ? this.atasan.id_personil : null,
      gambar: "-",
      jabatan: this.jabatanForm,
    };

      console.log(reqBody);

      try {
      const { data } = await this.personel.registerPersonel(reqBody);
      
      if (data && data.kode === "201") {
        await this.paginatedData();
        this.closeModalForm();
        this.successMessage = "Berhasil Disimpan";
        this.successDescription = "Anda berhasil menyimpan data";
        this.showSuccessModal = true;
        setTimeout(() => {
          this.showSuccessModal = false;
        }, 2000);
      } else {
        this.errorMessage = data.message || "Gagal menyimpan data, cek kembali formulir Anda.";
        setTimeout(() => {
          this.errorMessage = "";
        }, 1000);
      }
    } catch (error) {
      console.error("Error response:", error.response);
      this.errorMessage = error.response?.data?.message || "Terjadi kesalahan saat menyimpan data.";
      setTimeout(() => {
        this.errorMessage = "";
      }, 1000);
    }
  },

    async changePage(page) {
      this.currentPage = page;
      await this.paginatedData();
    },
    async detail(uid) {
      const data = await this.personel.fetchDetailPersonel(uid);
      console.log("ceeeeeeeeeee", data);
      return data.data.res.data;
    },

    async showModalDetail(id_personil) {
      const data = await this.detail(id_personil);
      this.detailData = data;
      this.itemToShow = id_personil;
      this.showDetailUser = true;
    },

    closeModalDetail() {
      this.showDetailUser = false;
      this.itemToShow = null;
    },

    async downloadPersonil() {
      try {
        // Panggil API
        const response = await this.personel.downloadPersonil();
        const blob = new Blob([response.data], { type: 'application/octet-stream' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'personil_data.csv';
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
  },
};
</script>
