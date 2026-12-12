export default {
  ssr: true,
  target: 'server',

  server: {
    port: 3000,
    host: '127.0.0.1',
  },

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
  publicRuntimeConfig: {
    apiBaseURL: process.env.API_BASE_URL,
    apiTimeout: Number(process.env.API_TIMEOUT || 15000),
  },
  css: ['@mdi/font/css/materialdesignicons.css', '@/assets/css/main.css'],

  plugins: [
    {
      src: '@/plugins/auth-persistence.js',
      mode: 'client',
    },
    {
      src: '~/plugins/cart-persistence.js',
      mode: 'client',
    },
    '~/plugins/helper.js',
    '@/plugins/api.js',
  ],

  buildModules: ['@nuxtjs/vuetify', '@nuxtjs/eslint-module'],

  modules: ['@nuxtjs/axios'],

  axios: {
    baseURL: 'http://127.0.0.1:3001',
    proxyHeaders: false,
  },

  vuetify: {
    optionsPath: './vuetify.options.js',
  },

  components: true,

  build: {},
}
