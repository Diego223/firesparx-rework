// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: true },
  modules: [
    '@nuxt/ui', // Nuxt UI Module
    '@nuxt/image', // Nuxt Image Module
    '@nuxt/eslint', // Nuxt ESLint Module
    '@nuxt/icon', // Nuxt Icon Module
    '@nuxt/fonts', // Nuxt Font Module
    '@nuxtjs/color-mode' // Módulo para manejo de temas
  ],
  css: ['~/public/assets/css/main.css'],
  ui: {
    fonts: true,
    theme:{
      colors:[
        'primary' , 'error' , 'success' , 'warning' , 'info' , 'text' ,
      ]
    }
  },
  colorMode: {
    classSuffix: ''
  }
})