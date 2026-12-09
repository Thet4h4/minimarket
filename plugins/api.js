export default ({ $axios, $config }, inject) => {
  const api = $axios.create({
    timeout: $config.apiTimeout,

    headers: {
      common: {
        Accept: 'application/json',
      },
    },
  })

  api.setBaseURL($config.apiBaseURL)

  inject('api', api)
}
