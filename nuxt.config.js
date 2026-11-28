export default {
  ssr: true,
  target: 'server',

  head: {
    title: 'MiniMarket',
    htmlAttrs: {
      lang: 'en',
    },
    meta: [
      { charset: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        hid: 'description',
        name: 'description',
        content: 'MiniMarket - Online Shopping Store',
      },
    ],
  },

  css: ['@mdi/font/css/materialdesignicons.css', '@/assets/css/main.css'],

  buildModules: ['@nuxtjs/vuetify', '@nuxtjs/eslint-module'],

  modules: ['@nuxtjs/axios'],

  axios: {
    baseURL: process.env.API_BASE_URL || 'http://localhost:3001',
  },

  vuetify: {
    optionsPath: './vuetify.options.js',
  },

  components: true,

  build: {},
}
