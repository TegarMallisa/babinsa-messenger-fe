<template>
  <div class="flex flex-col">
    <!-- address -->
    <Address :menu="'Manajemen Wilayah'" :pathSubMenu="'/manajemen-wilayah/struktur-anggota'"
      :subMenu="'Struktur Anggota'" />

    <!-- Judul Halaman -->
    <div class="mt-4  sm:flex sm:justify-between items-center">
      <!-- Bagian Judul -->
      <div class="mb-5">
        <span class="text-[30px] font-semibold">Struktur Anggota</span>
      </div>

      <!-- Bagian Tombol -->
      <div class="mb-5">
        <button class="bg-white font-semibold p-2 pl-5 h-[44px] ext-[16px] rounded-lg border shadow mr-3">
          Download
          <Icon name="heroicons:chevron-down" class="h-5 w-5 mr-2 text-muted-foreground" />
        </button>

        <button @click="showModalForm(item, submitFormAdd, 'Tambah Anggota')"
          class="bg-gradient-to-tr from-[#095C37] to-[#099250] hover:from-[#095C37] hover:to-[#095C37] shadow-inner text-white font-semibold p-2 pr-4 pl-4 h-[44px] ext-[16px] rounded-lg border ">
          <Icon name="heroicons:plus" class="h-5 w-5 text-white text-muted-foreground" />
          Anggota
        </button>
      </div>
    </div>
    
    <!-- Konten -->
    <button class="bg-white font-semibold h-[44px] w-[161px] rounded-md border  mb-6">
      <Icon name="heroicons:lock-open" class="h-5 w-5 mr-2 text-muted-foreground" />
      Kunci Pohon
    </button>
    <Pohon :family="familyData" />
  </div>

</template>

<script>
definePageMeta({
  middleware: ['auth']
});
export default {
  data() {
    return {
      familyData: [
        {
          name: "Cameron Williamson",
          image: "/account.svg",
          position: "KSAD",
          children: [
            {
              name: "Eleanor Pena",
              image: "/account.svg",
              position: "KODAM",
              children: [
                {
                  name: "Bessie Cooper",
                  image: "/account.svg",
                  position: "KOREM 072/Pamungkas (DIY)",
                  children: [
                    {
                      name: "Ralph Edwards",
                      image: "/account.svg",
                      position: "KODIM 0732/Sleman (DIY)",
                    },
                    {
                      name: "Darrell Steward",
                      image: "/account.svg",
                      position: "KODIM 1006/Babarsari",
                    },
                  ]
                },
                {
                  name: "Devon Lane",
                  image: "/account.svg",
                  position: "KOREM 101/Antasari",
                  children: [
                    {
                      name: "Ralph Edwards",
                      image: "/account.svg",
                      position: "KODIM 0732/Sleman (DIY)",
                    },
                    {
                      name: "Darrell Steward",
                      image: "/account.svg",
                      position: "KODIM 1006/Babarsari",
                    },
                  ]
                },
              ]
            },
          ]
        },
      ]
    };
  },
};
</script>