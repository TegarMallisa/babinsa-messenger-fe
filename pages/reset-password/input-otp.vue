<template>
  <div class="flex justify-center items-center h-screen bg-gray-200">
    <div class="bg-white p-8 rounded-lg w-[445px] h-flex">
      <span class="mb-4 text-3xl font-bold block text-center">Masukkan OTP</span>
      <span class="block mb-6 text-center">Masukan kode OTP yang dikirimkan melalui email yang anda masukan. <NuxtLink
          to="/reset-password/input-email" class="text-[#2E90FA] hover:text-[#2e5efa]">Ubah Email</NuxtLink>
      </span>
      <div class="block mt-4 pl-4 bg-red-300 p-2 mb-4 rounded-lg" v-if="errorMessage">
        <span class="text-white text-[14px]">{{ errorMessage }}</span>
      </div>
      <div class="block mt-4 pl-4 bg-green-300 p-2 mb-4 rounded-lg" v-if="message">
        <span class="text-white text-[14px]">{{ message }}</span>
      </div>

      <form @submit.prevent="handleOtp">
        <div class="mb-6 pl-6 relative flex justify-between">
          <input v-for="(code, index) in otpCode" :key="index" v-model="otpCode[index]" ref="otpInputs"
            :id="'otp-' + (index + 1)" class="w-1/5 p-2 rounded border mr-6 text-center" type="text" maxlength="1"
            placeholder="0" @input="handleInput(index)" required />
        </div>

        <span class="block text-center mb-6">
          Tidak mendapatkan Kode?
          <button @click="reSend" type="button" class="text-[#2E90FA] hover:text-[#2e5efa]">
            Kirim Ulang
          </button>
        </span>

        <button type="submit"
          class="bg-gradient-to-tr from-[#095C37] to-[#099250] hover:from-[#095C37] hover:to-[#095C37] shadow-inner text-[16px] transition-all duration-200 w-full text-blue-50 rounded-lg p-2">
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
    this.email = email
  },
  methods: {
    async handleOtp() {
      const otpString = this.otpCode.join('');
      const { error } = await this.auth.verifyOTP({
          email: this.email,
          otp: otpString
        });
      if (!error.value) {
        useRouter().push({
          path: '/reset-password/',
          query: { email: this.email }
        });
      } else {
        const key = error._key
        console.log(error)
        this.errorMessage = error._object[key].data.message
        setTimeout(() => {
          this.errorMessage = "";
        }, 1000);
      }

    },
    async reSend() {
      const { data, error } = await this.auth.sendOTP(this.email);
      if (!error.value) {
        console.log(data._rawValue.message)
        this.message = data._rawValue.message
        setTimeout(() => {
          this.message = "";
        }, 1000);
      } else {
        const key= error._key
        console.log(error)
        this.errorMessage = error._object[key].data.message
        setTimeout(() => {
          this.errorMessage = "";
        }, 1000);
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
