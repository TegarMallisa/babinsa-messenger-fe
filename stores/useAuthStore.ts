import { defineStore } from "pinia";
import { useApiFetch } from "~/composables/useApiFetch";

type User = {
  id: number;
  name: string;
  email: string;
}

type Credentials = {
  email: string;
  password: string;
}


type OTPPayload = {
  email: string;
  otp: string;
}

type ResetPasswordPayload = {
  email: string;
  newPassword: string;
  confirmPassword: string
}


export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const isLoggedIn = computed(() => !!user.value)

  async function logout() {
    await useApiFetch("/auth/v1/logout", { method: "POST" });
    user.value = null;
    navigateTo("/login");
  }

  async function fetchUser() {
    const { data } = await useApiFetch("/auth/v1/detail/(id)");
    user.value = data.value as User;
  }

  async function login(credentials: Credentials) {

    const login = await useApiFetch("/auth/v1/login", {
      method: "POST",
      body: credentials,
    });
    await fetchUser();

    return login;
  }

  async function sendOTP(email: string) {
    const sendOTP = await useApiFetch("/auth/v1/send-otp", {
      method: "POST",
      body: { email },
    });

    return sendOTP
  }

  async function verifyOTP(payload: OTPPayload) {
    const verifyOTP = await useApiFetch("/auth/v1/input-otp", {
      method: "POST",
      body: payload,
    });
    console.log(verifyOTP)
    return verifyOTP;
  }

  async function resetPassword(payload: ResetPasswordPayload) {
    const resetPassword = await useApiFetch("/auth/v1/new-password", {
      method: "PATCH",
      body: payload,
    });
    console.log(resetPassword)
    return resetPassword;
  }


  return {
    user,
    login,
    isLoggedIn,
    fetchUser,
    logout,
    sendOTP,
    verifyOTP,
    resetPassword
  };
})