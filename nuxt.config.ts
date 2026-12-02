export default defineNuxtConfig({
  modules: [
    function (_options, nuxt) {
      // @nuxtjs/tailwindcss 5.3.5 calls nuxt.options.watch.push in dev.
      // Nuxt 3.0.0-rc.14 never creates that array, so `yarn dev` crashes.
      if (!Array.isArray(nuxt.options.watch)) {
        nuxt.options.watch = []
      }
    },
    '@nuxtjs/tailwindcss',
    '@intlify/nuxt3',
  ],
  intlify: {
    localeDir: 'locales',
    vueI18n: {
      locale: 'en',
      fallbackLocale: 'en',
    },
  },
})
