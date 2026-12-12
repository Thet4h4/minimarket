const AUTH_STORAGE_KEY = 'minimarket-auth-v2'

export default ({ store }) => {
  try {
    const savedAuth = sessionStorage.getItem(AUTH_STORAGE_KEY)

    if (savedAuth) {
      const auth = JSON.parse(savedAuth)

      if (auth.token && auth.refresh_token && auth.user) {
        store.commit('SET_AUTH', auth)
      }
    }
  } catch {
    // Storage may be unavailable.
  }

  store.subscribe((mutation, state) => {
    try {
      if (mutation.type === 'CLEAR_AUTH') {
        sessionStorage.removeItem(AUTH_STORAGE_KEY)

        return
      }

      if (['SET_AUTH', 'SET_TOKENS', 'SET_USER'].includes(mutation.type)) {
        sessionStorage.setItem(
          AUTH_STORAGE_KEY,
          JSON.stringify({
            user: state.user,
            token: state.token,
            refresh_token: state.refresh_token,
            expires_at: state.expires_at,
          })
        )
      }
    } catch {
      // Storage may be unavailable.
    }
  })
}
