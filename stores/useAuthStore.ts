import {defineStore} from "pinia";
import {useApiFetch} from "~/composables/useApiFetch";

type User = {
  id: number;
  name: string;
  email: string;
}

type Credentials = {
  email: string;
  password: string;
}


export const useAuthStore = defineStore('auth', () => {
  const user = ref<User | null>(null)
  const isLoggedIn = computed(() => !!user.value)

  async function logout() {
    await useApiFetch("/auth/v1/logout", {method: "POST"});
    user.value = null;
    navigateTo("/");
  }

  async function fetchUser() {
    const {data, error} = await useApiFetch("/auth/v1/detail/(id)");
    console.log("USER",error)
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


  return {user, login, isLoggedIn, fetchUser, logout}
})