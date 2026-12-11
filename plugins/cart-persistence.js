export default ({ store }) => {
  const CART_STORAGE_KEY = 'minimarket-cart-v2'

  window.onNuxtReady(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY)

      if (savedCart) {
        const cart = JSON.parse(savedCart)

        if (Array.isArray(cart)) {
          store.commit('SET_CART', cart)
        }
      }
    } catch (error) {
      console.error('Failed to restore cart:', error)

      try {
        localStorage.removeItem(CART_STORAGE_KEY)
      } catch (storageError) {
        console.error('Failed to clear cart storage:', storageError)
      }
    }

    store.subscribe((mutation, state) => {
      try {
        localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.cart))
      } catch (error) {
        console.error('Failed to save cart:', error)
      }
    })
  })
}
