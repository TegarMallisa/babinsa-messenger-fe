<template>
  <div class="flex justify-center items-center h-screen bg-gray-200">
    <div class="bg-white p-8 rounded-lg" style="width: 445px; height: 430px;">
      <span class="mb-4 text-3xl font-bold block text-center">Masukkan OTP</span>
      <span class="block mb-6 text-center">Masukan kode OTP yang dikirimkan melalui email yang anda masukan. <NuxtLink
          to="/reset-password/forgot-password" class="text-[#2E90FA] hover:text-[#2e5efa]">Ubah Email</NuxtLink>
      </span>
      <div class="block mt-4 pl-4 bg-red-300 p-2 mb-4 rounded-lg" v-if="errorMessage">
        <span class="text-white text-[14px]">{{ errorMessage }}</span>
      </div>
      <div class="block mt-4 pl-4 bg-green-300 p-2 mb-4 rounded-lg" v-if="message">
        <span class="text-white text-[14px]">{{ message }}</span>
      </div>

      <form @submit.prevent="handleOtp">
        <div class="mb-6 relative flex justify-between">
          <input v-for="(code, index) in otpCode" :key="index" v-model="otpCode[index]" ref="otpInputs"
            :id="'otp-' + (index + 1)" class="w-1/5 p-2 rounded border mr-9 text-center" type="text" maxlength="1"
            placeholder="0" @input="handleInput(index)" required />
        </div>

        <span class="block text-center mb-6">
          Tidak mendapatkan Kode?
          <button @click="reSend" type="button" class="text-[#2E90FA] hover:text-[#2e5efa]">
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
      try {
        const otpString = this.otpCode.join('');
        const response = await fetch("https://c7b2-2001-448a-4047-2f84-20c1-8c16-8476-82b1.ngrok-free.app/auth/v1/input-otp", {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: this.email,
            otp: otpString
          })
        });
        console.log(otpString);

        const responseData = await response.json();

        if (response.status === 200) {
          console.log(responseData.message);
          const email = this.email;
          this.$router.push({ path: '/reset-password/', query: { email } });
        } else {
          this.errorMessage = responseData.message;
          console.log(responseData.message);
          setTimeout(() => {
            this.errorMessage = "";
          }, 1500);
        }
      } catch (error) {
        console.error("An error occurred during login:", error);
      }

    },
    async reSend() {
      const response = await fetch("https://c7b2-2001-448a-4047-2f84-20c1-8c16-8476-82b1.ngrok-free.app/auth/v1/send-otp", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: this.email
        })
      });
      const responseDataSend = await response.json();
      if (response.status === 200) {
        this.message = responseDataSend.message;
        console.log(responseDataSend.message)
        setTimeout(() => {
          this.message = "";
        }, 1500);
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
