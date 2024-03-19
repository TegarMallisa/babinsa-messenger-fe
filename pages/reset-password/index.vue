<template>
  <div class="flex justify-center items-center h-screen bg-gray-200">
    <div class="bg-white p-8 rounded-lg" style="width: 445px; height: 466px;">
      <span class="mb-4 text-3xl font-bold block text-center">Lupa Password</span>
      <span class="block mb-4 text-center">Masukkan password baru Anda</span>
      <form class="block" @submit.prevent="submitForm">
        <div class="mb-4 relative">
          <label for="password" class="mb-2 block">Password</label>
          <div class="relative mt-2 rounded-md shadow-sm">
            <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Icon name="heroicons:lock-closed" class="text-gray-600" />
            </div>
            <input :type="newPasswordFieldType" v-model="newPassword" id="password" class="block w-full rounded-md border-0 py-1.5 pl-10 pr-20 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-400 sm:text-sm sm:leading-6" placeholder="Masukan Password Baru">
            <div class="absolute inset-y-0 right-0 flex items-center pr-3">
              <button
                type="button"
                class="focus:outline-none"
                @click="toggleNewPasswordVisibility"
              >
                <Icon name="heroicons:eye" v-if="!newPasswordVisible" class="h-6 w-6 text-gray-600" />
                <Icon name="heroicons:eye-slash" v-else class="h-6 w-6 text-gray-600" />
              </button>
            </div>
          </div>
        </div>

        <div class="mb-4 relative">
          <label for="confirm-password" class="mb-2 block">Konfirmasi Password Baru</label>
          <div class="relative mt-2 rounded-md shadow-sm">
            <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Icon name="heroicons:lock-closed" class="text-gray-600" />
            </div>
            <input :type="confirmPasswordFieldType" v-model="confirmPassword" @input="checkPasswordMatch" id="confirm-password" class="block w-full rounded-md border-0 py-1.5 pl-10 pr-20 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-400 sm:text-sm sm:leading-6" placeholder="Masukan Confirm Password">
            <div class="absolute inset-y-0 right-0 flex items-center pr-3">
              <button
                type="button"
                class="focus:outline-none"
                @click="toggleConfirmPasswordVisibility"
              >
                <Icon name="heroicons:eye" v-if="!confirmPasswordVisible" class="h-6 w-6 text-gray-600" />
                <Icon name="heroicons:eye-slash" v-else class="h-6 w-6 text-gray-600" />
              </button>
            </div>
          </div>
          <span v-if="passwordMismatch" class="text-red-500 text-sm">Password tidak sama!</span>
        </div>

        <button
          type="submit"
          class="bg-[#095C37] hover:bg-[#099250] transition-all duration-200 w-full text-blue-50 rounded-lg p-2"
          :disabled="passwordMismatch || !newPassword || !confirmPassword"
        >
          Reset Password
        </button>
      </form>
      <NuxtLink to="/" class="text-[#DC6803] hover:underline text-center font-bold mt-10 block">
            <Icon name="heroicons:arrow-left" class="h-6 w-6 mr-2 pl-2" />
            <span>Kembali Halaman Utama</span>
        </NuxtLink>

      <!-- Pop-up component -->
      <SuccessResetPassword v-if="showSuccessPopup" @close="closeSuccessPopup" />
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
      newPasswordVisible: false,
      confirmPasswordVisible: false,
      newPassword: '',
      confirmPassword: '',
      passwordMismatch: false,
      showSuccessPopup: false
    };
  },
  computed: {
    newPasswordFieldType() {
      return this.newPasswordVisible ? 'text' : 'password';
    },
    confirmPasswordFieldType() {
      return this.confirmPasswordVisible ? 'text' : 'password';
    }
  },
  methods: {
    toggleNewPasswordVisibility() {
      this.newPasswordVisible = !this.newPasswordVisible;
    },
    toggleConfirmPasswordVisibility() {
      this.confirmPasswordVisible = !this.confirmPasswordVisible;
    },
    checkPasswordMatch() {
      this.passwordMismatch = this.newPassword !== this.confirmPassword;
    },
    submitForm() {
      // Kirim logika reset password di sini
      // Jika berhasil, tampilkan pop-up
      this.showSuccessPopup = true;

      // Tunggu 2 detik, lalu tutup pop-up dan redirect ke halaman "/"
      setTimeout(() => {
        this.closeSuccessPopup();
        this.$router.push('/');
      }, 2000);
    },
    closeSuccessPopup() {
      this.showSuccessPopup = false;
    }
  }
};
</script>
