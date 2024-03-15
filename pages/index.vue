<template>
  <NuxtLayout :name="layout">
    <div class="flex justify-center items-center h-screen bg-gray-200">
    <div class="bg-white p-8 rounded-lg" style="width: 442px; height: 445px;">
      <span class="mb-4 text-3xl font-bold block text-center">Selamat Datang Kembali</span>
      <span class="block mb-4 text-center">Masukkan kredensial untuk mengakses akun Anda</span>
      <form class="block" @submit.prevent="handleLogin">
        <div class="mb-4 relative">
          <label for="email" class="mb-2 block">Email</label>
          <div class="flex items-center border rounded-lg">
            <Icon name="heroicons:envelope" class="h-6 w-6 mr-2 text-gray-600 pl-2" />
            <input
              id="email"
              class="w-full p-2 rounded"
              type="email"
              placeholder="Masukan Alamat email"
            />
          </div>
        </div>


        <div class="mb-4 relative">
          <label for="password" class="mb-2 block">Password</label>
          <div class="flex items-center border rounded-lg">
            <Icon name="heroicons:lock-closed" class="h-6 w-6 mr-2 text-gray-600 pl-2" />
            <input
              id="password"
              class="w-full p-2 rounded"
              :type="passwordFieldType"
              placeholder="Masukan Password"
            />
            <button
              type="button"
              class="focus:outline-none"
              @click="togglePasswordVisibility"
            >
              <Icon name="heroicons:eye" v-if="!passwordVisible" class="h-6 w-6 text-gray-600" />
              <Icon name="heroicons:eye-slash" v-else class="h-6 w-6 text-gray-600" />
            </button>
          </div>
        </div>

        <div class="flex items-center justify-between mb-4 m-1">
          <div class="flex items-center">
            <input type="checkbox" id="remember-me" class="mr-2">
            <label for="remember-me" class="text-gray-600">Ingat Saya</label>
          </div>
          <NuxtLink to="/reset-password/forgot-password" class="text-blue-500 hover:underline">Lupa Password?</NuxtLink>
        </div>

        <button
          type="submit"
          class="bg-[#095C37] hover:bg-[#099250] transition-all duration-200 w-full text-blue-50 rounded-lg p-2"
        >
          Login
        </button>
      </form>
    </div>
  </div>
  </NuxtLayout>

</template>

<script>
definePageMeta({
  layout: "custom",
});
export default {
  data() {
    return {
      passwordVisible: false
    };
  },
  computed: {
    passwordFieldType() {
      return this.passwordVisible ? 'text' : 'password';
    }
  },
  methods: {
    togglePasswordVisibility() {
      this.passwordVisible = !this.passwordVisible;
    },
    handleLogin(){
      this.$router.push('/welcome-page');
    }
  }
};
</script>
