export default ({ $axios, $config, store }, inject) => {
  const api = $axios.create({
    baseURL: $config.apiBaseURL,
    timeout: $config.apiTimeout,
    headers: {
      common: {
        Accept: 'application/json',
      },
    },
  })

  // Request Interceptor

  api.interceptors.request.use((config) => {
    const isInternalRequest =
      config.baseURL === api.defaults.baseURL && /^\/(?![\\/])/.test(config.url || '')

    if (config.skipAuth || !isInternalRequest || config.url === '/auth/login') {
      return config
    }

    if (store.state.token) {
      config.headers.Authorization = `Bearer ${store.state.token}`
    }

    return config
  })

  // Response Interceptor
  const handleUnauthorized = (response, status) => {
    if (status !== 401) return

    const config = response?.config
    const token = store.state.token

    if (!token || !config || config.skipAuth) return

    if (config.headers?.Authorization === `Bearer ${token}`) {
      store.commit('CLEAR_AUTH')
    }
  }
  api.interceptors.response.use(
    (response) => {
      const body = response.data

      if (typeof body?.status === 'number' && (body.status < 200 || body.status >= 300)) {
        handleUnauthorized(response, body.status)

        const error = new Error(body.message || body.error || 'API request failed.')

        error.response = response

        throw error
      }

      return response
    },

    (error) => {
      handleUnauthorized(error.response, error.response?.status)

      throw error
    }
  )

  inject('api', api)
}
