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
    apiBaseURL: 'https://sehregoli-test-api.sifb.ir/api/v1',
    apiTimeout: 15000,
    imageBaseURL: process.env.IMAGE_BASE_URL || '',
  },
  css: ['@mdi/font/css/materialdesignicons.css', '@/assets/css/main.css'],

  plugins: [
    '@/plugins/api.js',
    {
      src: '@/plugins/auth-persistence.js',
      mode: 'client',
    },
    {
      src: '@/plugins/cart-persistence.js',
      mode: 'client',
    },
    '@/plugins/helper.js',
  ],

  buildModules: ['@nuxtjs/vuetify', '@nuxtjs/eslint-module'],

  modules: ['@nuxtjs/axios'],

  axios: {
    proxyHeaders: false,
  },

  vuetify: {
    defaultAssets: false,
    optionsPath: './vuetify.options.js',
  },

  components: true,

  build: {},
}
