export default ({ store }) => {
  const storageKey = 'minimarket-cart'

  try {
    const savedCart = localStorage.getItem(storageKey)

    if (savedCart) {
      const cart = JSON.parse(savedCart)

      if (Array.isArray(cart)) {
        store.commit('SET_CART', cart)
      }
    }
  } catch (error) {
    console.error('Failed to restore cart:', error)
    localStorage.removeItem(storageKey)
  }

  store.subscribe((mutation, state) => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(state.cart))
    } catch (error) {
      console.error('Failed to save cart:', error)
    }
  })
}
