import { loginWithApi, register, getCurrentUser, logoutFromApi } from '@/api/auth'
import { CART_RESULT_CODES } from '@/constants/cart'
import { isProductAvailable } from '@/utils/product'
import { ROLES, ADMIN_PAGE_PERMISSIONS } from '@/constants/permissions'
export const state = () => ({
  cart: [],

  // Authentication
  user: null,
  token: null,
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

  roles(state) {
    return state.user?.roles || []
  },
  permissions(state, getters) {
    const permissions = getters.roles
      .flatMap((role) => role.actions || [])
      .map((action) => action.alias)
      .filter(Boolean)

    return [...new Set(permissions)]
  },
  hasPermission(state, getters) {
    return (permission) => {
      return getters.isAuthenticated && getters.permissions.includes(permission)
    }
  },
  hasRole(state, getters) {
    return (roleId) => {
      return getters.isAuthenticated && getters.roles.some((role) => role.id === roleId)
    }
  },
  isAdmin(state, getters) {
    return getters.hasRole(ROLES.ADMIN)
  },

  canAccessAdmin(state, getters) {
    return (
      getters.isAdmin &&
      Object.values(ADMIN_PAGE_PERMISSIONS).some((permission) => getters.hasPermission(permission))
    )
  },

  canAccessAdminPage(state, getters) {
    return (path) => {
      if (!getters.canAccessAdmin) return false

      const normalizedPath = path.replace(/\/+$/, '')

      if (normalizedPath === '/admin') {
        return true
      }

      const permission = ADMIN_PAGE_PERMISSIONS[normalizedPath]

      return Boolean(permission && getters.hasPermission(permission))
    }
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

  SET_AUTH(state, { user, token }) {
    state.user = user
    state.token = token
  },

  CLEAR_AUTH(state) {
    state.user = null
    state.token = null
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
    const { token, user } = await loginWithApi(this.$api, credentials)

    if (!token || !user) {
      throw new Error('Invalid login response.')
    }

    commit('SET_AUTH', { token, user })

    return user
  },

  async register(context, userData) {
    return await register(this.$api, userData)
  },

  async fetchCurrentUser({ state, commit }) {
    const token = state.token

    if (!token) return null

    const user = await getCurrentUser(this.$api)

    if (state.token !== token) {
      return null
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
