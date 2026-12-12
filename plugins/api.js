import { refreshAccessToken } from '@/api/auth'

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

  let refreshJob = null
  let sessionVersion = 0

  store.subscribe((mutation) => {
    if (mutation.type === 'SET_AUTH' || mutation.type === 'CLEAR_AUTH') {
      sessionVersion++
      refreshJob = null
    }
  })

  const publicEndpoints = ['/auth/login', '/auth/register', '/auth/refresh']

  // Request Interceptor

  api.interceptors.request.use((config) => {
    const isInternalRequest =
      config.baseURL === api.defaults.baseURL && /^\/(?![\\/])/.test(config.url || '')

    if (config.skipAuth || !isInternalRequest || publicEndpoints.includes(config.url)) {
      return config
    }

    if (config._authSession !== undefined && config._authSession !== sessionVersion) {
      throw new Error('Authentication session changed.')
    }

    if (store.state.token) {
      config.headers = config.headers || {}

      config.headers.Authorization = `Bearer ${store.state.token}`

      config._authSession = sessionVersion
    }

    return config
  })

  // Shared Refresh Promise

  const refreshSession = () => {
    if (refreshJob) {
      return refreshJob.promise
    }

    const version = sessionVersion

    const job = {
      promise: null,
    }

    refreshJob = job

    job.promise = refreshAccessToken(api, store.state.refresh_token)
      .then((response) => {
        if (version !== sessionVersion) {
          throw new Error('Authentication session changed.')
        }

        if (!response?.accessToken || !Number.isFinite(response.expiresIn)) {
          throw new Error('Invalid refresh response.')
        }

        store.commit('SET_TOKENS', response)

        return response.accessToken
      })
      .catch((error) => {
        const status = error.response?.status

        if (version === sessionVersion && [400, 401, 403].includes(status)) {
          store.commit('CLEAR_AUTH')
        }

        throw error
      })
      .finally(() => {
        if (refreshJob === job) {
          refreshJob = null
        }
      })

    return job.promise
  }

  // Response Interceptor

  api.interceptors.response.use(
    (response) => response,

    async (error) => {
      const request = error.config

      if (
        error.response?.status !== 401 ||
        !request ||
        request.skipAuth ||
        request._retry ||
        request._authSession !== sessionVersion ||
        !store.state.refresh_token
      ) {
        throw error
      }

      // Automatically retry safe read requests only.
      if (!['get', 'head'].includes(request.method)) {
        throw error
      }

      request._retry = true

      const sentAuthorization = request.headers?.Authorization

      const currentAuthorization = `Bearer ${store.state.token}`

      if (sentAuthorization === currentAuthorization) {
        await refreshSession()
      }

      if (request._authSession !== sessionVersion) {
        throw error
      }

      return api.request(request)
    }
  )

  inject('api', api)
}
