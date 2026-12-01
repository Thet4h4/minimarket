const AUTH_STORAGE_KEY = 'minimarket-auth'

export default ({ store }) => {
  try {
    const savedAuth = localStorage.getItem(AUTH_STORAGE_KEY)

    if (savedAuth) {
      const auth = JSON.parse(savedAuth)

      if (auth && auth.token && auth.user) {
        store.commit('SET_AUTH', auth)
      }
    }
  } catch (error) {
    console.error('Failed to restore authentication:', error)
    localStorage.removeItem(AUTH_STORAGE_KEY)
  }

  store.subscribe((mutation, state) => {
    try {
      if (mutation.type === 'SET_AUTH') {
        localStorage.setItem(
          AUTH_STORAGE_KEY,
          JSON.stringify({
            user: state.user,
            token: state.token,
          })
        )
      }

      if (mutation.type === 'CLEAR_AUTH') {
        localStorage.removeItem(AUTH_STORAGE_KEY)
      }
    } catch (error) {
      console.error('Failed to persist authentication:', error)
    }
  })
}
