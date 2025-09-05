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
  css: [
    '~/public/assets/css/main.css',
    'leaflet/dist/leaflet.css',
  ],
  build: {
    transpile: ['@vue-leaflet/vue-leaflet']
  },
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
  },
  runtimeConfig: {
    // Variables privadas (solo disponibles en el servidor)
    // apiSecret: process.env.NUXT_API_SECRET,
    
    // Variables públicas (expuestas al cliente)
    public: {
      emailjsServiceId: process.env.NUXT_EMAILJS_SERVICE_ID,
      emailjsTemplateId: process.env.NUXT_EMAILJS_TEMPLATE_ID,
      emailjsPublicKey: process.env.NUXT_EMAILJS_PUBLIC_KEY,
      contactEmail: process.env.NUXT_CONTACT_EMAIL,
    }
  }
})