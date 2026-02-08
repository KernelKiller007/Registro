// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: [
    ['vuetify-nuxt-module', {
      vuetifyOptions: {
        //configuracuion de opciones del paquete Mdi
        icons:{
          defaultset: 'mdi'
        },
      },
    }],
  ],
  typescript: {
    strict: false,
    typeCheck: false
  },
  vite: {
    server: {
      fs: {
        strict: false
      }
    }
  }
})
