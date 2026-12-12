import { loginWithApi, register, getCurrentUser, logoutFromApi } from '@/api/auth'
import { CART_RESULT_CODES } from '@/constants/cart'
import { isProductAvailable } from '@/utils/product'

export const state = () => ({
  cart: [],

  // Authentication
  user: null,
  token: null,
  refresh_token: null,
  expires_at: null,
})

export const getters = {
  // Cart Getters

  cartCount(state) {
    return state.cart.reduce((total, item) => total + item.quantity, 0)
  },

  cartUniqueCount(state) {
    return state.cart.length
  },

  cartTotal(state) {
    return state.cart.reduce((total, item) => total + item.price * item.quantity, 0)
  },

  // Auth Getters

  isAuthenticated(state) {
    return Boolean(state.token)
  },
  isAdmin(state) {
    return Boolean(state.token && state.user?.role === 'admin')
  },
}

export const mutations = {
  // Cart Mutations

  SET_CART(state, cart) {
    state.cart = cart
  },

  ADD_TO_CART(state, { product, quantity }) {
    const index = state.cart.findIndex((item) => item.id === product.id)

    const cartItem = {
      ...product,
      quantity,
    }

    if (index !== -1) {
      state.cart.splice(index, 1, cartItem)
    } else {
      state.cart.push(cartItem)
    }
  },

  UPDATE_QUANTITY(state, { id, quantity }) {
    const cartItem = state.cart.find((item) => item.id === id)

    if (cartItem) {
      cartItem.quantity = quantity
    }
  },

  REMOVE_FROM_CART(state, id) {
    state.cart = state.cart.filter((item) => item.id !== id)
  },

  CLEAR_CART(state) {
    state.cart = []
  },

  SET_AUTH(
    state,
    { user, token, refresh_token: refreshToken = null, expires_at: expiresAt = null }
  ) {
    state.user = user
    state.token = token
    state.refresh_token = refreshToken
    state.expires_at = expiresAt
  },

  CLEAR_AUTH(state) {
    state.user = null
    state.token = null
    state.refresh_token = null
    state.expires_at = null
  },
  SET_TOKENS(state, response) {
    state.token = response.accessToken

    state.refresh_token = response.refreshToken || state.refresh_token

    state.expires_at = Date.now() + response.expiresIn * 1000
  },

  SET_USER(state, user) {
    state.user = user
  },
}

export const actions = {
  // Cart Actions

  addToCart({ state, commit }, product) {
    if (
      !product ||
      !Number.isSafeInteger(product.id) ||
      product.id <= 0 ||
      !Number.isSafeInteger(product.stock) ||
      product.stock < 0 ||
      !Number.isFinite(product.price) ||
      product.price < 0
    ) {
      return {
        success: false,
        code: CART_RESULT_CODES.INVALID_PRODUCT,
      }
    }

    if (!isProductAvailable(product)) {
      return {
        success: false,
        code: CART_RESULT_CODES.PRODUCT_UNAVAILABLE,
      }
    }

    const cartItem = state.cart.find((item) => item.id === product.id)

    const currentQuantity = cartItem?.quantity || 0

    if (currentQuantity >= product.stock) {
      return {
        success: false,
        code: CART_RESULT_CODES.STOCK_LIMIT_REACHED,
      }
    }

    const quantity = currentQuantity + 1

    commit('ADD_TO_CART', {
      product,
      quantity,
    })

    return {
      success: true,
      code: CART_RESULT_CODES.PRODUCT_ADDED,
      quantity,
    }
  },

  updateQuantity({ state, commit }, { id, quantity }) {
    const cartItem = state.cart.find((item) => item.id === id)

    if (!cartItem) {
      return {
        success: false,
        code: CART_RESULT_CODES.ITEM_NOT_FOUND,
      }
    }

    if (!Number.isSafeInteger(quantity) || quantity < 1) {
      return {
        success: false,
        code: CART_RESULT_CODES.INVALID_QUANTITY,
      }
    }

    if (quantity > cartItem.quantity) {
      if (!isProductAvailable(cartItem)) {
        return {
          success: false,
          code: CART_RESULT_CODES.PRODUCT_UNAVAILABLE,
        }
      }

      if (quantity > cartItem.stock) {
        return {
          success: false,
          code: CART_RESULT_CODES.STOCK_LIMIT_REACHED,
        }
      }
    }

    commit('UPDATE_QUANTITY', {
      id,
      quantity,
    })

    return {
      success: true,
      code: CART_RESULT_CODES.QUANTITY_UPDATED,
      quantity,
    }
  },

  removeFromCart({ state, commit }, id) {
    const cartItem = state.cart.find((item) => item.id === id)

    if (!cartItem) {
      return {
        success: false,
        code: CART_RESULT_CODES.ITEM_NOT_FOUND,
      }
    }

    commit('REMOVE_FROM_CART', id)

    return {
      success: true,
      code: CART_RESULT_CODES.PRODUCT_REMOVED,
    }
  },

  clearCart({ commit }) {
    commit('CLEAR_CART')

    return {
      success: true,
      code: CART_RESULT_CODES.CART_CLEARED,
    }
  },

  async login({ commit }, credentials) {
    const response = await loginWithApi(this.$api, credentials)

    commit('SET_AUTH', {
      user: response.user,
      token: response.accessToken,
      refresh_token: response.refreshToken,
      expires_at: Date.now() + response.expiresIn * 1000,
    })

    return response.user
  },

  async register(context, userData) {
    return await register(this.$api, userData)
  },

  async fetchCurrentUser({ state, commit }) {
    const token = state.token
    const user = await getCurrentUser(this.$api)

    if (!state.token || !token || state.user?.id !== user.id) {
      throw new Error('Authentication session changed.')
    }

    commit('SET_USER', user)

    return user
  },

  async logout({ state, commit }) {
    const token = state.token

    commit('CLEAR_AUTH')

    if (token) {
      await logoutFromApi(this.$api, token)
    }
  },
}
