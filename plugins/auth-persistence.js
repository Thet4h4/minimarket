const AUTH_STORAGE_KEY = 'minimarket-sehregoli-auth-v1'

export default async ({ store }) => {
  // Restore authentication

  try {
    const savedAuth = sessionStorage.getItem(AUTH_STORAGE_KEY)

    if (savedAuth) {
      const auth = JSON.parse(savedAuth)

      if (auth.token && auth.user) {
        store.commit('SET_AUTH', auth)
      }
    }
  } catch {
    // Storage may be unavailable.
  }

  // Persist authentication

  store.subscribe((mutation, state) => {
    try {
      if (mutation.type === 'CLEAR_AUTH') {
        sessionStorage.removeItem(AUTH_STORAGE_KEY)

        return
      }

      if (['SET_AUTH', 'SET_USER'].includes(mutation.type)) {
        sessionStorage.setItem(
          AUTH_STORAGE_KEY,
          JSON.stringify({
            user: state.user,
            token: state.token,
          })
        )
      }
    } catch {
      // Storage may be unavailable.
    }
  })

  // Validate authentication

  if (store.state.token) {
    try {
      await store.dispatch('fetchCurrentUser')
    } catch {
      // Unauthorized responses are handled by the interceptor.
    }
  }
}
