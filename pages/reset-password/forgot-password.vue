<template>
    <div class="flex justify-center items-center h-screen bg-gray-200">
      <div class="bg-white p-8 rounded-lg" style="width: 445px; height: 376px;">
        <span class="mb-4 text-3xl font-bold block text-center">Lupa Password</span>
        <span class="block mb-4 text-center">Masukkan email yang terdaftar di aplikasi</span>
        <form class="block" @submit.prevent="handleForgot">
          <div class="mb-4 relative">
            <label for="email" class="mb-2 block">Email</label>
            <div class="flex items-center border rounded-lg">
              <Icon name="heroicons:envelope" class="h-6 w-6 mr-2 text-gray-600 pl-2" />
              <input
                id="email"
                v-model="email"
                class="w-full p-2 rounded"
                type="email"
                placeholder="Masukan Alamat email"
                required
              />
            </div>
          </div>
  
          <button
            type="submit"
            class="bg-[#095C37] hover:bg-[#099250] transition-all duration-200 w-full text-blue-50 rounded-lg p-2"
          >
            Proses
          </button>
        </form>
        <NuxtLink to="/" class="text-[#DC6803] hover:underline text-center font-bold mt-4 block">
            <Icon name="heroicons:arrow-left" class="h-6 w-6 mr-2 pl-2" />
            <span>Kembali Halaman Utama</span>
        </NuxtLink>
      </div>
    </div>
  </template>

<script>
definePageMeta({
  layout: "custom",
});
  export default {
  data() {
      return {
          email: '',
      };
  },
  methods: {
      handleForgot() {

        console.log('Data Formulir:', this.email);
        this.$router.push({ path: '/reset-password/forgot-otp' });
      }
  }
  };
</script>