// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/styles/variables.css'],

  // Forces Nuxt's internal network layers to bind strictly to standard IPv4
  devServer: {
    port: 3000,
    host: 'localhost'
  },

  // Ensures Vite's nested development server maps to the same loopback origin
  vite: {
    server: {
      host: 'localhost'
    }
  }
})