<template>
  <NuxtLayout :name="layout">
    <div class="flex justify-center items-center h-screen bg-gray-200">
      <div class="bg-white p-8 rounded-lg" style="width: 442px; height: 445px;">
        <span class="mb-4 text-3xl font-bold block text-center">Selamat Datang Kembali</span>
        <span class="block mb-4 text-center">Masukkan kredensial untuk mengakses akun Anda</span>
        <form class="block" @submit.prevent="handleLogin">
          <div class="mb-4 relative">
            <label for="email" class="mb-2 block">Email</label>
            <div class="relative mt-2 rounded-md shadow-sm">
              <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Icon name="heroicons:envelope" class="text-gray-600" />
              </div>
              <input type="email" name="email" id="email"
                class="block w-full rounded-md border-0 py-1.5 pl-10 pr-20 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-400 sm:text-sm sm:leading-6"
                placeholder="Masukan Alamat email" required>
            </div>
          </div>


          <div class="mb-4 relative">
            <label for="password" class="mb-2 block">Password</label>
            <div class="relative mt-2 rounded-md shadow-sm">
              <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                <Icon name="heroicons:lock-closed" class="text-gray-600" />
              </div>
              <input :type="passwordFieldType" name="password" id="password"
                class="block w-full rounded-md border-0 py-1.5 pl-10 pr-20 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-400 sm:text-sm sm:leading-6"
                placeholder="Masukan Alamat email">
              <div class="absolute inset-y-0 right-0 flex items-center pr-3">
                <button type="button" class="focus:outline-none" @click="togglePasswordVisibility">
                  <Icon name="heroicons:eye" v-if="!passwordVisible" class="h-6 w-6 text-gray-600" />
                  <Icon name="heroicons:eye-slash" v-else class="h-6 w-6 text-gray-600" />
                </button>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between mb-4 m-1">
            <div class="flex items-center">
              <input type="checkbox" id="remember-me" class="mr-2">
              <label for="remember-me" class="text-gray-600">Ingat Saya</label>
            </div>
            <NuxtLink to="/reset-password/forgot-password" class="text-blue-500 hover:underline">Lupa Password?
            </NuxtLink>
          </div>

          <button type="submit"
            class="bg-[#095C37] hover:bg-[#099250] transition-all duration-200 w-full text-blue-50 rounded-lg p-2">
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
    handleLogin() {
      this.$router.push('/welcome-page');
    }
  }
};
</script>
