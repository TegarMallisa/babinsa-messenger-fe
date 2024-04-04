<template>
  <div class="flex justify-center items-center h-screen bg-gray-200">
    <div class="bg-white p-8 rounded-lg" style="width: 445px; height: 376px;">
      <span class="mb-4 text-3xl font-bold block text-center">Lupa Password</span>
      <span class="block mb-4 text-center">Masukkan email yang terdaftar di aplikasi</span>
      <div class="block mt-4 pl-4 bg-red-300 p-2 mb-4 rounded-lg" v-if="errorMessage">
        <span class="text-white text-[14px]">{{ errorMessage }}</span>
      </div>
      <form class="block" @submit.prevent="handleForgot">
        <div class="mb-4 relative">
          <label for="email" class="mb-2 block">Email</label>
          <div class="relative mt-2 rounded-md shadow-sm">
            <div class="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
              <Icon name="heroicons:envelope" class="text-gray-600" />
            </div>
            <input type="email" name="email" v-model="email"
              class="block w-full rounded-md border-0 py-1.5 pl-10 pr-20 text-gray-900 ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-gray-400 sm:text-sm sm:leading-6"
              placeholder="Masukan Alamat email" required>

          </div>

        </div>

        <button type="submit"
          class="bg-[#095C37] hover:bg-[#099250] transition-all duration-200 w-full text-blue-50 rounded-lg p-2">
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
      errorMessage: ''
    };
  },
  mounted() {
    const msg = this.$route.query.msg;
    this.errorMessage = msg
    setTimeout(() => {
            this.errorMessage = "";
          }, 1500);
  },
  methods: {
    async handleForgot() {
      try {

        const response = await fetch(apiLink()+"/auth/v1/send-otp", {
          method: "POST",
          credentials: "include",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            email: this.email
          })
        });
        
        const responseData = await response.json();

        if (response.status === 200) {

          const email = this.email;
          this.$router.push({ path: '/reset-password/forgot-otp', query: { email } });
        } else if (response.status === 400) {
          this.errorMessage = responseData.message;
          setTimeout(() => {
            this.errorMessage = "";
          }, 1500);
          console.log(responseData.message);
        } else if (response.status === 500) {
          this.errorMessage = responseData.message;
          setTimeout(() => {
            this.errorMessage = "";
          }, 1500);
        } else {
          this.errorMessage = responseData.message;
          setTimeout(() => {
            this.errorMessage = "";
          }, 1500);
        }
      } catch (error) {
        console.error("An error occurred during login:", error);
      }
    }
  }
};
</script>