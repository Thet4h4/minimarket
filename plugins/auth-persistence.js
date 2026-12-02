export default ({ store }) => {
  const authStorageKey = 'minimarket-auth'

  try {
    const savedAuth = localStorage.getItem(authStorageKey)

    if (savedAuth) {
      const auth = JSON.parse(savedAuth)

      if (auth && auth.token && auth.user) {
        store.commit('SET_AUTH', auth)
      }
    }
  } catch (error) {
    console.error('Failed to restore authentication:', error)

    try {
      localStorage.removeItem(authStorageKey)
    } catch (storageError) {
      console.error('Failed to clear auth storage:', storageError)
    }
  }

  store.subscribe((mutation, state) => {
    try {
      if (mutation.type === 'SET_AUTH') {
        localStorage.setItem(
          authStorageKey,
          JSON.stringify({
            user: state.user,
            token: state.token,
          })
        )
      } else if (mutation.type === 'CLEAR_AUTH') {
        localStorage.removeItem(authStorageKey)
      }
    } catch (error) {
      console.error('Failed to persist authentication:', error)
    }
  })
}
