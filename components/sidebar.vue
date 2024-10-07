<template>
  <aside class="sticky top-0 w-full max-w-sm">
    <div class="flex flex-col justify-between h-full bg-card">
      <div
        class="flex w-full flex-col gap-5 overflow-y-auto pl-3 scrollbar-thin scrollbar-thumb-input scrollbar-thumb-rounded-md"
      >
        <SidebarItem class="" :links="menu" />
      </div>

      <div class="w-full">
        <hr class="mt-auto" />
        <div class="flex justify-between p-3">
          <div class="flex">
            <img src="/public/dummy-avatar.svg" alt="" class="mr-3" />
            <div class="flex flex-col w-[150px]">
              <span class="mb-0 text-sm truncate overflow-hidden">{{
                akun.res?.data?.admin?.nama ? akun.res.data.admin.nama : "-"
              }}</span>
              <span class="text-xs truncate overflow-hidden">{{
                akun.res?.data?.admin?.email ? akun.res.data.admin.email : "-"
              }}</span>
            </div>
          </div>

          <button @click="handleLogout()" class="hover:bg-gray-200">
            <Icon
              name="heroicons:arrow-right-on-rectangle"
              class="h-5 w-5 m-1 text-muted-foreground"
            />
          </button>
        </div>
      </div>
    </div>
  </aside>
</template>

<script>
export default {
  data() {
    return {
      auth: null,
      akun: [],
      menu: [
        {
          title: "Dashboard",
          icon: "heroicons:bars-3-bottom-right",
          index: 0,
        },
        {
          title: "Pelaporan Personel",
          icon: "heroicons:square-3-stack-3d",
          items: [
            {
              title: "Manajemen Laporan",
              link: "/pelaporan-personel/manajemen-laporan",
            },
            {
              title: "Manajemen Babinsa",
              link: "/pelaporan-personel/manajemen-babinsa",
            },
          ],
        },
        {
          title: "Manajemen Wilayah",
          icon: "heroicons:square-3-stack-3d",
          items: [
            {
              title: "Daftar Anggota",
              link: "/manajemen-wilayah/daftar-anggota",
            },
            {
              title: "Struktur Anggota",
              link: "/manajemen-wilayah/struktur-anggota",
            },
            {
              title: "Statistik Anggota",
              link: "/manajemen-wilayah/statistik-anggota",
            },
            {
              title: "Data Penanaman",
              link: "/manajemen-wilayah/data-penanaman",
            },
            {
              title: "Broadcast Pesan",
              link: "/manajemen-wilayah/broadcast-pesan",
            },
          ],
        },
        {
          title: "Pimpinan",
          icon: "heroicons:square-3-stack-3d",
          items: [
            { title: "Analytic Pimpinan", link: "/pimpinan/analytic-pimpinan" },
            { title: "Rekap Tanaman", link: "/pimpinan/rekap-tanaman" },
          ],
        },
        {
          title: "CSR",
          icon: "heroicons:square-3-stack-3d",
          items: [
            { title: "Analytic CSR", link: "/csr/analytic-csr" },
            { title: "Rekap Tanaman", link: "/csr/rekap-tanaman" },
          ],
        },
        {
          title: "Konfigurasi",
          icon: "heroicons:square-3-stack-3d",
          items: [
            { title: "Pohon Komando", link: "/konfigurasi/pohon-komando" },
            { title: "Pohon Akses", link: "/konfigurasi/pohon-akses" },
            {
              title: "Konfigurasi Sistem",
              link: "/konfigurasi/konfigurasi-sistem",
            },
          ],
        },
      ],
      bottomMenu: [
        {
          title: "Logout",
          icon: "heroicons:arrow-right-on-rectangle",
        },
      ],
    };
  },

  async mounted() {
    this.auth = useAuthStore();
    const authStore = useAuthStore();
    this.akun = authStore.user;
  },
  methods: {
    async handleLogout() {
      await this.auth.logout();
    },
  },
};
</script>
