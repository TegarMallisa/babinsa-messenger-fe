<template>
  <div class="flex justify-center items-center h-screen bg-gray-200">
    <div class="bg-white p-8 rounded-lg w-[445px] h-flex">
      <span class="mb-4 text-3xl font-bold block text-center">Masukkan OTP</span>
      <span class="block mb-6 text-center">Masukkan kode OTP yang dikirimkan melalui email. <NuxtLink
          to="/reset-password/input-email" class="text-[#2E90FA] hover:text-[#2e5efa]">Ubah Email</NuxtLink>
      </span>
      <div class="block mt-4 pl-4 bg-red-300 p-2 mb-4 rounded-lg" v-if="errorMessage">
        <span class="text-white text-[14px]">{{ errorMessage }}</span>
      </div>

      <form @submit.prevent="handleOtp">
        <div class="mb-6 pl-6 relative flex justify-between">
          <input
            v-for="(code, index) in otpCode"
            :key="index"
            v-model="otpCode[index]"
            ref="otpInputs"
            :id="'otp-' + (index + 1)"
            class="w-1/5 p-2 rounded border mr-6 text-center"
            type="text"
            maxlength="1"
            placeholder="0"
            @input="handleInput(index)"
            required
          />
        </div>

        <span class="block text-center mb-6">
          Tidak mendapatkan kode?
          <button @click="reSend" type="button" class="text-[#2E90FA] hover:text-[#2e5efa]">
            Kirim Ulang
          </button>
        </span>

        <button
          type="submit"
          class="bg-gradient-to-tr from-[#095C37] to-[#099250] hover:from-[#095C37] hover:to-[#095C37] shadow-inner text-[16px] transition-all duration-200 w-full text-blue-50 rounded-lg p-2"
        >
          Verifikasi
        </button>
      </form>

      <NuxtLink to="/login" class="text-[#DC6803] hover:underline text-center font-bold mt-9 block">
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
      auth: useAuthStore(),
      otpCode: ['', '', '', '', ''],
      email: '',
      errorMessage: '',
      message: ''
    };
  },
  mounted() {
    const email = this.$route.query.email;
    this.email = email;
  },
  methods: {
    async handleOtp() {
  const otpString = this.otpCode.join('');
  console.log("OTP yang dimasukkan:", otpString); // Log OTP untuk debugging

  try {
    const response = await this.auth.verifyOTP({
      email: this.email,
      otp: otpString
    });

    // Log respons API untuk melihat strukturnya
    console.log("Response dari verifikasi OTP:", response);

    // Memastikan verifikasi dengan memeriksa pesan dari API
    if (response.data && response.data.kode === '200' && response.data.message === 'OTP valid') {
      document.cookie = "otpVerified=true"; // Simpan status verifikasi OTP di cookie
      useRouter().push({
        path: '/reset-password/',
        query: { email: this.email }
      });
    } else {
      this.errorMessage = "Kode OTP salah atau tidak valid. Mohon coba lagi.";
      setTimeout(() => {
        this.errorMessage = "";
      }, 2000);
    }
  } catch (error) {
    console.error("Kesalahan saat memverifikasi OTP:", error);
    this.errorMessage = "Terjadi kesalahan pada sistem. Mohon coba lagi.";
    setTimeout(() => {
      this.errorMessage = "";
    }, 2000);
  }
},
    async reSend() {
      const { data, error } = await this.auth.sendOTP(this.email);
      if (!error.value) {
        this.message = "Kode OTP telah dikirim ulang.";
        setTimeout(() => {
          this.message = "";
        }, 2000);
      } else {
        this.errorMessage = "Gagal mengirim ulang OTP. Silakan coba lagi.";
        setTimeout(() => {
          this.errorMessage = "";
        }, 2000);
      }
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
