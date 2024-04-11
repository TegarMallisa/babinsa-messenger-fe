<template>
  <div>
    <!-- address -->
    <Address :menu="'Konfigurasi'" :pathSubMenu="'/konfigurasi/konfigurasi-sistem'" :subMenu="'Konfigurasi Sistem'" />

    <!-- Judul Halaman -->
    <div class="mt-4  sm:flex sm:justify-between items-center">
      <span class="text-[30px] font-semibold">Konfigurasi Sistem</span>
    </div>
    <!-- Kode Aktivasi -->
    <div class="flex items-center justify-between rounded-lg border h-[80px] bg-white shadow-md mt-5">
      <div class="ml-6">
        <span class="text-[18px] font-sans font-semibold">Kode Aktivasi</span>
      </div>
      <div class="flex items-center">
        <input type="text" placeholder="Kode Aktivasi"
          class="h-[40px] w-[127px] rounded-lg text-center text-black bg-gray-200" />
        <button class="text-black font-bold p-3">
          <Icon name="heroicons:document-duplicate"
            class="h-5 w-5 text-muted-foreground text-gray-600 hover:text-black" />
        </button>
        <button class="text-orange font-bold p-3">
          <Icon name="heroicons:pencil" class="h-5 w-5 text-muted-foreground text-orange-500 hover:text-orange-900" />
        </button>
      </div>

    </div>


    <div class="rounded-lg border bg-white shadow-md mt-5 p-5">
      <div class="flex items-center justify-between">
        <span class="text-[18px] font-semibold">Setting target</span>
        <button class=" text-orange font-bold p-2">
          <Icon name="heroicons:pencil" class="h-5 w-5 mr-1 text-muted-foreground" />
        </button>
      </div>

      <div class="flex items-center justify-center mt-3">
        <div class="flex flex-wrap items-center justify-between w-full">

          <!-- Input 1: Target Nasional -->
          <div class="w-full md:w-1/6 mb-4 md:mb-0 pr-4 flex-grow">
            <label for="daerah-militer" class="block mb-1 text-[14px]">Target Nasional</label>
            <input type="text" id="daerah-militer" class="w-full h-[44px] pl-3 text-[16px] py-2 border rounded-md"
              placeholder="Masukan Target Nasional" />
          </div>

          <!-- Input 2: Target Kodam -->
          <div class="w-full md:w-1/6 pr-4 flex-grow">
            <label for="jabatan" class="block mb-1 text-[14px]">Target Kodam</label>
            <input type="text" id="jabatan" class="w-full h-[44px] pl-3 text-[16px] border rounded-md"
              placeholder="Masukkan Target Kodam" />
          </div>

          <!-- Input 3: Target Korem -->
          <div class="w-full md:w-1/6 pr-4 flex-grow">
            <label for="jabatan" class="block mb-1 text-[14px]">Target Korem</label>
            <input type="text" id="jabatan" class="w-full h-[44px] pl-3 text-[16px] py-2 border rounded-md"
              placeholder="Masukkan Target Korem" />
          </div>

          <!-- Input 4: Target Kodim -->
          <div class="w-full md:w-1/6 pr-4 flex-grow">
            <label for="jabatan" class="block mb-1 text-[14px]">Target Kodim</label>
            <input type="text" id="jabatan" class="w-full h-[44px] pl-3 text-[16px] py-2 border rounded-md"
              placeholder="Masukkan Target Kodim" />
          </div>

          <!-- Input 5: Target Koramil -->
          <div class="w-full md:w-1/6 pr-4 flex-grow">
            <label for="jabatan" class="block mb-1 text-[14px]">Target Koramil</label>
            <input type="text" id="jabatan" class="w-full h-[44px] pl-3 text-[16px] py-2 border rounded-md"
              placeholder="Masukkan Target Koramil" />
          </div>
        </div>
      </div>
    </div>


  </div>
</template>

<script>
definePageMeta({
  middleware: ['auth']
});
</script>