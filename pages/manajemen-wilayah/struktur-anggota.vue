<template>
    <div class="container pt-5">
        <NuxtLink to="/dashboard">
            <Icon name="heroicons:home" class="h-5 w-5 mr-1 text-muted-foreground" />
        </NuxtLink>

        <Icon name="heroicons:chevron-right" class="h-4 w-4 mr-1 text-muted-foreground" />

           <span class="mr-2 text-gray-500 text-xs">Manajemen Wilayah</span> 

        <Icon name="heroicons:chevron-right" class="h-4 w-4 mr-1 text-muted-foreground" />

        <NuxtLink to="/pelaporan-personel/manajemen-laporan" class="text-gray-500 text-xs">
            Struktur Anggota
        </NuxtLink>

        <div class="mt-4 flex justify-between items-center">
            <span class="text-2xl font-semibold">Struktur Anggota</span>
            <div class="">
                <button class="bg-white font-semibold p-2 pl-5 rounded-md border shadow mr-3">
                    Download
                    <Icon name="heroicons:chevron-down" class="h-5 w-5 mr-2 text-muted-foreground" />
                </button>
                <button class="bg-green-800  text-white font-semibold p-2 rounded-md border shadow">
                    <Icon name="heroicons:plus" class="h-5 w-5 text-white text-muted-foreground" />
                    Anggota
                </button>
            </div>
        </div>

        <button class="bg-white font-semibold p-2 pl-5 pr-6 rounded-md border shadow mt-4">
            <Icon name="heroicons:lock-closed" class="h-5 w-5 mr-2 text-muted-foreground" />
            Kunci Pohon
        </button>

    </div>
  </template>

<script>

</script>