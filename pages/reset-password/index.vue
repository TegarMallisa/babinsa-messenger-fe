<template>
  <div class="flex justify-center items-center h-screen bg-gray-200">
    <div class="bg-white p-8 rounded-lg" style="width: 445px; height: 466px;">
      <span class="mb-4 text-3xl font-bold block text-center">Lupa Password</span>
      <span class="block mb-4 text-center">Masukkan password baru Anda</span>
      <form class="block" @submit.prevent="submitForm">
        <div class="mb-4 relative">
          <label for="new-password" class="mb-2 block">Password Baru</label>
          <div class="flex items-center border rounded-lg">
            <Icon name="heroicons:lock-closed" class="h-6 w-6 mr-2 text-gray-600 pl-2" />
            <input
              id="new-password"
              class="w-full p-2 rounded"
              :type="newPasswordFieldType"
              placeholder="Masukkan Password Baru"
              v-model="newPassword"
              required
            />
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

        <div class="mb-4 relative">
          <label for="confirm-password" class="mb-2 block">Konfirmasi Password Baru</label>
          <div class="flex items-center border rounded-lg">
            <Icon name="heroicons:lock-closed" class="h-6 w-6 mr-2 text-gray-600 pl-2" />
            <input
              id="confirm-password"
              class="w-full p-2 rounded"
              :type="confirmPasswordFieldType"
              placeholder="Konfirmasi Password Baru"
              v-model="confirmPassword"
              @input="checkPasswordMatch"
              required
            />
            <button
              type="button"
              class="focus:outline-none"
              @click="toggleConfirmPasswordVisibility"
            >
              <Icon name="heroicons:eye" v-if="!confirmPasswordVisible" class="h-6 w-6 text-gray-600" />
              <Icon name="heroicons:eye-slash" v-else class="h-6 w-6 text-gray-600" />
            </button>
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
      }, 1000);
    },
    closeSuccessPopup() {
      this.showSuccessPopup = false;
    }
  }
};
</script>
