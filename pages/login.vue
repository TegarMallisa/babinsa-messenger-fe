<template>
  <NuxtLayout :name="layout">
    <div class="flex justify-center items-center h-screen bg-gray-200">
      <!-- Perubahan warna untuk accesibilty -->
      <div
        class="bg-white p-8 rounded-lg w-[442px] h-flex shadow-lg ring-1 ring-gray-300"
      >
        <span class="mb-4 text-3xl font-bold block text-center"
          >Selamat Datang Kembali</span
        >
        <span class="block mb-4 text-[16px] text-center"
          >Masukkan kredensial untuk mengakses akun Anda</span
        >
        <div
          v-if="errorMessage"
          aria-live="assertive"
          class="block mt-4 pl-4 bg-red-300 p-2 mb-4 rounded-lg"
        >
          <span class="text-white text-[14px]">{{ errorMessage }}</span>
        </div>

        <form class="block" @submit.prevent="handleLogin()">
          <div class="mb-4 relative">
            <label for="email" class="mb-2 text-[14px] block">Email</label>
            <div class="relative mt-2 rounded-md shadow-sm">
              <div
                class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"
              >
                <Icon name="heroicons:envelope" class="text-gray-600" />
              </div>
              <input
                type="email"
                name="email"
                v-model="form.email"
                class="block w-full text-[16px] rounded-md border-0 py-1.5 pl-10 pr-20 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-400 sm:text-sm sm:leading-6"
                placeholder="Masukan Alamat email"
                aria-label="Email"
                required
              />
            </div>
          </div>

          <div class="mb-8 relative">
            <label for="password" class="mb-2 text-[14px] block"
              >Password</label
            >
            <div class="relative mt-2 rounded-md shadow-sm">
              <div
                class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3"
              >
                <Icon name="heroicons:lock-closed" class="text-gray-600" />
              </div>
              <input
                :type="passwordFieldType"
                name="password"
                v-model="form.password"
                class="block w-full text-[16px] rounded-md border-0 py-1.5 pl-10 pr-20 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-400 sm:text-sm sm:leading-6"
                placeholder="Masukan Password"
                required
              />

              <!-- Accesibility button +aria label -->
              <div class="absolute inset-y-0 right-0 flex items-center pr-3">
                <button
                  type="button"
                  class="focus:outline-none"
                  @click="togglePasswordVisibility"
                  :aria-label="
                    passwordVisible
                      ? 'Sembunyikan kata sandi'
                      : 'Tampilkan kata sandi'
                  "
                >
                  <Icon
                    name="heroicons:eye"
                    v-if="!passwordVisible"
                    class="h-6 w-6 text-gray-600"
                  />
                  <Icon
                    name="heroicons:eye-slash"
                    v-else
                    class="h-6 w-6 text-gray-600"
                  />
                </button>
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between mb-8 m-1">
            <div class="flex items-center">
              <input type="checkbox" id="remember-me" class="mr-2" />
              <label for="remember-me" class="text-gray-600 text-[14px]"
                >Ingat Saya</label
              >
            </div>

            <!-- Perubahan warna untuk accesibilty -->
            <NuxtLink
              to="/reset-password/input-email"
              class="text-blue-800 text-[14px] hover:underline"
            >
              Lupa Password?
            </NuxtLink>
          </div>

          <button
            type="submit"
            class="bg-gradient-to-tr from-[#095C37] to-[#099250] hover:from-[#095C37] hover:to-[#095C37] shadow-inner text-[16px] transition-all duration-200 w-full text-blue-50 rounded-lg p-2"
            aria-label="Login ke akun Anda"
          >
            Login
          </button>
        </form>
      </div>
    </div>
  </NuxtLayout>
</template>

<script>
import { useAuthStore } from "~/stores/use-auth-store";
definePageMeta({
  layout: "custom",
});

export default {
  data() {
    return {
      auth: useAuthStore(),
      form: {
        email: "",
        password: "",
      },
      passwordVisible: false,
      errorMessage: "",
    };
  },
  computed: {
    passwordFieldType() {
      return this.passwordVisible ? "text" : "password";
    },
  },
  methods: {
    togglePasswordVisibility() {
      this.passwordVisible = !this.passwordVisible;
    },

    async handleLogin() {
      if (this.auth.isLoggedIn) {
        await navigateTo("/");
      }
      const data = await this.auth.login(this.form);

      if (data.data.kode == "200") {
        await navigateTo("/");
      } else {
        this.errorMessage = edata.data.message || "Layanan tidak tersedia";
        setTimeout(() => {
          this.errorMessage = "";
        }, 1000);
      }
    },
  },
};
</script>
