// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  devtools: { enabled: true },

  modules: [
    "nuxt-icon",
    "@vueuse/nuxt",
    "nuxt-headlessui",
    "@morev/vue-transitions/nuxt",
    "@nuxtjs/tailwindcss",
    '@pinia/nuxt',
  ],

  tailwindcss: { exposeConfig: true },
  headlessui: { prefix: "H" },

  app: {
    head: {
      title: "Big Military System",
      link: [
        // Favicon
        { rel: "icon", type: "image/x-icon", href: "/icon-app.svg" },
        //Inter font
        { rel: "stylesheet", href: "https://rsms.me/inter/inter.css" },
        { rel: "preconnect", href: "https://rsms.me/" },
      ],
      htmlAttrs: {
        lang: 'en'
      }
    },
  },

  runtimeConfig: {
    public: {
      API_GATEWAY: process.env.apiUrl,
    },
  }
});