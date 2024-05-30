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
          "id_personil": "c301bbee-a48f-4c9a-91ec-1e2e45c613c2",
          "gambar": "-",
          "wilayah": "MABES TNI",
          "nama": "Andika Perkasa",
          "children": [
            {
              "id_personil": "b03a2b23-9474-4f2d-9c47-e17d5f8c5e71",
              "gambar": "-",
              "wilayah": "KODAM JAYA",
              "nama": "Mulyo Aji",
              "children": [
                {
                  "id_personil": "e7e989ff-3b37-4e4e-8a13-08471b9d7e99",
                  "gambar": "-",
                  "wilayah": "KOREM 051/Wijayakarta",
                  "nama": "Budiman",
                  "children": [
                    {
                      "id_personil": "7416f2d8-80fa-490c-82d5-e1632d7c2b70",
                      "gambar": "-",
                      "wilayah": "KODIM 0503/Jakarta Barat",
                      "nama": "Ahmad Yani",
                      "children": []
                    }
                  ]
                },
                {
                  "id_personil": "e5c4c2e3-5bfa-4a87-8f17-c5a0d1e8a53e",
                  "gambar": "-",
                  "wilayah": "KOREM 052/Wijayakarta",
                  "nama": "Sudirman",
                  "children": [
                    {
                      "id_personil": "50b6ef42-3d08-4e8e-8215-56a87c8c3f0f",
                      "gambar": "-",
                      "wilayah": "KODIM 0504/Jakarta Selatan",
                      "nama": "Sukarno",
                      "children": []
                    }
                  ]
                },
                {
                  "id_personil": "7f1a5fa3-8f82-4b5d-bb0c-8e6e6e30e8da",
                  "gambar": "-",
                  "wilayah": "KOREM 053/Wijayakarta",
                  "nama": "Suharto",
                  "children": [
                    {
                      "id_personil": "a7b5ea6e-6430-4b4b-8b88-6e2e5a6c6e7c",
                      "gambar": "-",
                      "wilayah": "KODIM 0505/Jakarta Timur",
                      "nama": "Dharma Putra",
                      "children": []
                    }
                  ]
                },
                {
                  "id_personil": "c9e5d4f4-5c96-4b1c-8d8f-7f0e0e0e0e0e",
                  "gambar": "-",
                  "wilayah": "KODIM 0506/Tangerang",
                  "nama": "Gatot Subroto",
                  "children": [
                    {
                      "id_personil": "e2d5a4c2-5f0c-4a7d-8d2d-7a1a0d2d2d2d",
                      "gambar": "-",
                      "wilayah": "KORAMIL 0506-01/Tangerang",
                      "nama": "Hadi Tjahjanto",
                      "children": []
                    },
                    {
                      "id_personil": "f3d5a7d2-5f8b-4a8d-8d3d-7b3a2e2d2d2d",
                      "gambar": "-",
                      "wilayah": "KORAMIL 0506-02/Tangerang",
                      "nama": "Moeldoko",
                      "children": [
                        {
                          "id_personil": "g3d5a7d2-5f8b-4a8d-8d3d-7b3a2e2d2d2d",
                          "gambar": "-",
                          "wilayah": "BABINSA 1115/Angkasa",
                          "nama": "Wiranto",
                          "children": []
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    };
  },
};
</script>