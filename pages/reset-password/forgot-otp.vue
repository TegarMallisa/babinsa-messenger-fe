<template>
  <div class="flex justify-center items-center h-screen bg-gray-200">
    <div class="bg-white p-8 rounded-lg" style="width: 445px; height: 430px;">
      <span class="mb-4 text-3xl font-bold block text-center">Masukkan OTP</span>
      <span class="block mb-6 text-center">Masukan kode OPT yang dikirimkan melalui email yang anda masukan. <NuxtLink
          to="/reset-password/forgot-password" class="text-[#2E90FA] hover:text-[#2e5efa]">Ubah Email</NuxtLink>
      </span>

      <form @submit.prevent="handleOtp">
        <div class="mb-6 relative flex justify-between">
          <input v-for="(code, index) in otpCode" :key="index" v-model="otpCode[index]" ref="otpInputs"
            :id="'otp-' + (index + 1)" class="w-1/5 p-2 rounded border mr-9 text-center" type="text" maxlength="1"
            placeholder="0" @input="handleInput(index)" required />
        </div>

        <span class="block text-center mb-6">
          Tidak mendapatkan Kode? 
          <button
          class="text-[#2E90FA] hover:text-[#2e5efa]">
          Kirim Ulang
        </button>
        </span>

        <button type="submit"
          class="bg-[#095C37] hover:bg-[#099250] transition-all duration-200 w-full text-blue-50 rounded-lg p-2">
          Verifikasi
        </button>
      </form>
      <NuxtLink to="/" class="text-[#DC6803] hover:underline text-center font-bold mt-9 block">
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
      otpCode: ['', '', '', '', '']
    };
  },
  methods: {
    handleOtp() {
      const otp = this.otpCode.join('');
      console.log('OTP Code:', otp);

      // Lakukan apa pun yang perlu Anda lakukan dengan kode OTP di sini
      this.$router.push({ path: '/reset-password/' });
    },
    handleInput(index) {
      if (this.otpCode[index].length === 1 && index < this.otpCode.length - 1) {
        this.$refs.otpInputs[index + 1].focus();
      } else if (this.otpCode[index].length === 0 && index > 0) {
        this.$refs.otpInputs[index - 1].focus();
      }
    }
  }
};
</script>
