<template>
  <div>
    <!-- address -->
    <Address :menu="'Manajemen Wilayah'" :pathSubMenu="'/manajemen-wilayah/statistik-anggota'"
      :subMenu="'Statistik Anggota'" />

    <!-- Judul Halaman -->
    <div class="mt-4  sm:flex sm:justify-between items-center">
      <!-- Bagian Judul -->
      <div class="mb-5">
        <span class="text-[30px] font-semibold">Statistik Anggota</span>
      </div>
      <!-- Bagian Tombol -->
      <div class="mb-5">
        <button class="bg-white font-semibold p-2 pl-5 h-[44px] ext-[16px] rounded-lg border shadow mr-3">
          Download
          <Icon name="heroicons:chevron-down" class="h-5 w-5 mr-2 text-muted-foreground" />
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
    <div class="rounded-lg border bg-white mt-5 p-5">
      <span class="pb-5 text-[18px]">Menampilkan Data</span>
      <div class="flex flex-wrap items-center justify-between w-full">
        <div class="w-full md:w-1/2 flex justify-center">
          <div class="text-center">
            <ProgressCircle class="mt-5" />
            <div class="progress-info">
              <span class="block text-sm">Target Pohon</span>
              <span class="block font-bold">400.000/1.000.000</span>
              <span class="block text-sm text-green-700">40% dari target</span>
            </div>
          </div>
        </div>
        <div class="w-full md:w-1/2">
          <table class="min-w-full divide-y divide-gray-200">
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="(value, label) in data" :key="label">
                <td class="whitespace-nowrap text-[14px]">{{ label }}</td>
                <td class="pb-3 pt-3 whitespace-nowrap text-[14px]">{{ value }}</td>
              </tr>
            </tbody>
          </table>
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
      data: {
        "No Register": "1234567890",
        "Nama Lengkap": "John Doe",
        "Daerah": "Jakarta",
        "Wilayah": "DKI Jakarta",
        "No. HP": "081234567890",
        "Zonasi": "Zona A",
        "Alamat": "Jl. Contoh No. 123",
        "Password": "********"
      }
    };
  }
};
</script>