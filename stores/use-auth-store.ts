import axios from "axios";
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
  confirmPassword: string;
}

export const useAuthStore = defineStore('auth', () => {
  const config = useRuntimeConfig();
  const API_GATEWAY = config.public.API_GATEWAY as string;

  const user = ref<User | null>(null);
  const isLoggedIn = computed(() => !!user.value);

  let userCookie = useCookie<string | null>('user');
  let userData = ref<string | null>(userCookie.value);
  let userIdCookie = useCookie<string | null>('userId');
  let userIdData = ref<string | null>(userIdCookie.value);

  // Fetch user data after login
  async function fetchUser(id: string) {
    const { data } = await useApiFetch(`/auth/v1/detail/${id}`, {
      method: "GET",
      headers: {
        'Content-Type': 'application/json',
        'Cookie': `adminId=${id}; jwtToken=${userCookie.value}`,
      },
    }) as any;
    user.value = data;
  }

  // Login function
  async function login(credentials: Credentials) {

    const loginResponse = await axios.post(`${API_GATEWAY}/auth/v1/login`, credentials, {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (loginResponse.data.res.token && loginResponse.data.res.adminId) {
      const { token, adminId } = loginResponse.data.res;
      userCookie.value = token;
      userData.value = token;

      userIdCookie.value = adminId;
      userIdData.value = adminId;

      // Fetch user details after successful login
      await fetchUser(adminId);
    }


    return loginResponse;
  }

  // Logout function
  async function logout() {
    await useApiFetch("/auth/v1/logout", { method: "POST" });
    user.value = null;
    navigateTo("/login");
  }

  // Send OTP
  async function sendOTP(email: string) {
    const response = await useApiFetch("/auth/v1/send-otp", {
      method: "POST",
      data: { email }, // Use `data` for Axios
    });

    return response;
  }

  // Verify OTP
  async function verifyOTP(payload: OTPPayload) {
    const response = await useApiFetch("/auth/v1/input-otp", {
      method: "POST",
      data: payload, // Use `data` for Axios
    });

    return response;
  }

  // Reset password
  async function resetPassword(payload: ResetPasswordPayload) {
    const response = await useApiFetch("/auth/v1/new-password", {
      method: "PATCH",
      data: payload, // Use `data` for Axios
    });

    return response;
  }

  return {
    userData,
    userIdData,
    user,
    isLoggedIn,
    login,
    fetchUser,
    logout,
    sendOTP,
    verifyOTP,
    resetPassword,
  };
});
