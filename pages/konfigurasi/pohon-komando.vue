<template>
  <div>
    <!-- Path -->
    <div class="overflow-x-auto whitespace-nowrap">
      <NuxtLink to="/dashboard">
        <Icon name="heroicons:home" class="h-5 w-5 mr-1 text-muted-foreground" />
      </NuxtLink>

      <Icon name="heroicons:chevron-right" class="h-4 w-4 mr-1 text-muted-foreground" />

      <span class="mr-2 text-gray-500 text-[14px]">Konfigurasi</span>

      <Icon name="heroicons:chevron-right" class="h-4 w-4 mr-1 text-muted-foreground" />

      <NuxtLink to="/pelaporan-personel/manajemen-babinsa" class="text-gray-500 text-[14px]">
        Pohon Komando
      </NuxtLink>
    </div>

    <!-- Judul Halaman -->
    <div class="mt-4  sm:flex sm:justify-between items-center">
      <!-- Bagian Judul -->
      <div class="mb-5">
        <span class="text-[30px] font-semibold">Pohon Komando</span>
      </div>

      <!-- Bagian Tombol -->
      <div class="mb-5">
        <button class="bg-card font-semibold p-2 pl-5 h-[44px] ext-[16px] rounded-lg border shadow mr-3">
          Download
          <Icon name="heroicons:chevron-down" class="h-5 w-5 mr-2 text-muted-foreground" />
        </button>

        <button @click="showModalForm(item, submitFormAdd, 'Tambah Anggota')"
          class="bg-gradient-to-tr from-[#095C37] to-[#099250] hover:from-[#095C37] hover:to-[#095C37] shadow-inner text-white font-semibold p-2 pr-4 pl-4 h-[44px] ext-[16px] rounded-lg border ">
          <Icon name="heroicons:plus" class="h-5 w-5 text-white text-muted-foreground" />
          Komando
        </button>
      </div>
    </div>

    <!-- button -->
    <div class="bg-[#EAECF0] p-1 w-fit rounded-lg">
      <button :class="{ 'bg-card text-black': isDataKomandoActive, ' text-black': !isDataKomandoActive }"
        class="text-[16px] font-semibold h-[44px] w-[163px] rounded-lg border" @click="toggleButton('dataKomando')">
        Data Komando
      </button>
      <button :class="{ 'bg-card text-black': isPohonKomandoActive, ' text-black': !isPohonKomandoActive }"
        class="text-[16px] font-semibold h-[44px] w-[163px] rounded-lg border" @click="toggleButton('pohonKomando')">
        Pohon Komando
      </button>
    </div>

    <PohonKomandoPohon v-if="isPohonKomandoActive" :family="familyData" />
    <PohonKomandoTabel v-if="isDataKomandoActive" />


  </div>
</template>

<script>
export default {
  data() {
    return {
      isDataKomandoActive: true,
      isPohonKomandoActive: false,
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
  methods: {
    toggleButton(buttonName) {
      // Setiap tombol diklik, atur variabel sesuai dengan nama tombol yang diklik
      if (buttonName === 'dataKomando') {
        this.isDataKomandoActive = true;
        this.isPohonKomandoActive = false;
      } else if (buttonName === 'pohonKomando') {
        this.isDataKomandoActive = false;
        this.isPohonKomandoActive = true;
      }
    }
  }
};
</script>