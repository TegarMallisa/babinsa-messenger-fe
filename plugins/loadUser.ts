import {useAuthStore} from "~/stores/use-auth-store";

export default defineNuxtPlugin(async (nuxtApp) => {
  const auth = useAuthStore();

  if (!auth.isLoggedIn) {
    await auth.fetchUser()
  }
})



