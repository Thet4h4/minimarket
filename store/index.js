import * as authApi from '~/api/auth'

export const state = () => ({
  cart: [],

  user: null,
  token: null,
})

export const getters = {
  cartCount(state) {
    return state.cart.reduce((total, item) => total + item.quantity, 0)
  },
  cartTotal(state) {
    return state.cart.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    )
  },

  isAuthenticated(state) {
    return !!state.token
  },
}

export const mutations = {
  SET_CART(state, cart) {
    state.cart = cart
  },

  ADD_TO_CART(state, product) {
    const existingProduct = state.cart.find((item) => item.id === product.id)

    if (existingProduct) {
      if (existingProduct.quantity < product.stock) {
        existingProduct.quantity++
      }
    } else if (product.stock > 0) {
      state.cart.push({
        ...product,
        quantity: 1,
      })
    }
  },

  UPDATE_QUANTITY(state, { id, quantity }) {
    const product = state.cart.find((item) => item.id === id)

    if (!product) return

    if (quantity <= 0) {
      state.cart = state.cart.filter((item) => item.id !== id)
      return
    }

    product.quantity = Math.min(quantity, product.stock)
  },

  REMOVE_FROM_CART(state, id) {
    state.cart = state.cart.filter((item) => item.id !== id)
  },

  CLEAR_CART(state) {
    state.cart = []
  },

  SET_AUTH(state, { user, token }) {
    state.user = user
    state.token = token
  },

  CLEAR_AUTH(state) {
    state.user = null
    state.token = null
  },
}

export const actions = {
  addToCart({ commit }, product) {
    commit('ADD_TO_CART', product)
  },

  updateQuantity({ commit }, payload) {
    commit('UPDATE_QUANTITY', payload)
  },

  removeFromCart({ commit }, id) {
    commit('REMOVE_FROM_CART', id)
  },

  clearCart({ commit }) {
    commit('CLEAR_CART')
  },

  async login({ commit }, userData) {
    const response = await authApi.login(this.$axios, userData)

    commit('SET_AUTH', {
      user: response.user,
      token: response.accessToken,
    })

    return response
  },

  async register({ commit }, userData) {
    const response = await authApi.register(this.$axios, userData)

    commit('SET_AUTH', {
      user: response.user,
      token: response.accessToken,
    })

    return response
  },

  logout({ commit }) {
    commit('CLEAR_AUTH')
  },
}
