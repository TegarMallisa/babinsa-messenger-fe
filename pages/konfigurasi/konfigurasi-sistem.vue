<template>
  <div>
    <!-- Navigation -->
    <div>
      <NuxtLink to="/dashboard">
        <Icon name="heroicons:home" class="h-5 w-5 mr-1 text-muted-foreground" />
      </NuxtLink>
      <Icon name="heroicons:chevron-right" class="h-4 w-4 mr-1 text-muted-foreground" />
      <span class="mr-2 text-gray-500 text-xs">Konfigurasi</span>
      <Icon name="heroicons:chevron-right" class="h-4 w-4 mr-1 text-muted-foreground" />
      <NuxtLink to="/pelaporan-personel/manajemen-laporan" class="text-gray-500 text-xs">
        Konfigurasi Sistem
      </NuxtLink>
    </div>

    <!-- Header -->
    <div class="mt-4 flex justify-between items-center">
      <span class="text-2xl font-semibold">Konfigurasi Sistem</span>
    </div>

    <!-- Table -->
    <div class="rounded-lg border bg-white mt-5">
      <div class="flex items-center p-5">
        <span class="font-semibold pr-3">Kode Aktivasi</span>
        <div class="relative ml-auto ">
          <input type="text" id="periode-laporan" placeholder="Kode Aktivasi" class=" p-1 bg-gray-100" />
        </div>
        <button class=" text-black font-bold p-2">
          <Icon name="heroicons:document-duplicate" class="h-5 w-5 mr-1 text-muted-foreground" />
        </button>
        <button class=" text-orange font-bold p-2">
          <Icon name="heroicons:pencil" class="h-5 w-5 mr-1 text-muted-foreground" />
        </button>

      </div>
    </div>

    <div class="rounded-lg border bg-white mt-5 p-5">
      <div class="flex items-center justify-between">
        <span class="text-2xl">Setting target</span>
        <button class=" text-orange font-bold p-2">
          <Icon name="heroicons:pencil" class="h-5 w-5 mr-1 text-muted-foreground" />
        </button>
      </div>

      <div class="flex items-center justify-center mt-3">
        <div class="flex flex-wrap items-center justify-between w-full">

          <!-- Input 1: Target Nasional -->
          <div class="w-full md:w-1/6 mb-4 md:mb-0 pr-4 flex-grow">
            <label for="daerah-militer" class="block mb-1">Target Nasional</label>
            <input type="text" id="daerah-militer" class="w-full pr-4 py-2 border rounded-md"
              placeholder="Masukan Target Nasional" />
          </div>

          <!-- Input 2: Target Kodam -->
          <div class="w-full md:w-1/6 pr-4 flex-grow">
            <label for="jabatan" class="block mb-1">Target Kodam</label>
            <input type="text" id="jabatan" class="w-full pr-4 py-2 border rounded-md"
              placeholder="Masukkan Target Kodam" />
          </div>

          <!-- Input 3: Target Korem -->
          <div class="w-full md:w-1/6 pr-4 flex-grow">
            <label for="jabatan" class="block mb-1">Target Korem</label>
            <input type="text" id="jabatan" class="w-full pr-4 py-2 border rounded-md"
              placeholder="Masukkan Target Korem" />
          </div>

          <!-- Input 4: Target Kodim -->
          <div class="w-full md:w-1/6 pr-4 flex-grow">
            <label for="jabatan" class="block mb-1">Target Kodim</label>
            <input type="text" id="jabatan" class="w-full pr-4 py-2 border rounded-md"
              placeholder="Masukkan Target Kodim" />
          </div>

          <!-- Input 5: Target Koramil -->
          <div class="w-full md:w-1/6 pr-4 flex-grow">
            <label for="jabatan" class="block mb-1">Target Koramil</label>
            <input type="text" id="jabatan" class="w-full pr-4 py-2 border rounded-md"
              placeholder="Masukkan Target Koramil" />
          </div>
        </div>
      </div>
    </div>


  </div>
</template>

<script>
</script>