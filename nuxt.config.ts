import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  modules: ['@nuxt/eslint', '@nuxt/fonts',],
  devtools: { enabled: true },

  css: ['~/assets/css/main.css'],
  compatibilityDate: '2025-07-15',

  vite: {
    plugins: [tailwindcss()],
  },

  fonts: {
    families: [
      {
        name: 'Inter',
        provider: 'google',
        weights: [400, 500, 600, 700], // Regular, Medium, Semi Bold, Bold
      },
      {
        name: 'Kumbh Sans',
        provider: 'google',
        weights: [400, 500], // Regular, Medium
      },
    ],
  },

  eslint: {
    config: {
      stylistic: true,
    },
  },
})
