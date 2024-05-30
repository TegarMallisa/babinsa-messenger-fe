import {useAuthStore} from "~/stores/use-auth-store";

export default defineNuxtRouteMiddleware((to, from) => {
  const auth = useAuthStore();

  if (!auth.isLoggedIn) {
    return navigateTo("/login", {replace: true});
  }
})