import { adaptProduct } from '@/adapters/product.adapter'

export const getProductPage = async (api, params = {}, config = {}) => {
  const response = await api.$get('/products', { ...config, params })

  return {
    data: response.data.map(adaptProduct),
    pagination: response.pagination,
    meta: response.meta,
  }
}

export const getProductById = async (api, id, config = {}) => {
  const response = await api.$get(`/products/${id}`, config)
  return adaptProduct(response.data)
}

export const createProduct = (api, payload) => api.$post('/products', payload)

export const updateProduct = (api, id, payload) => api.$patch(`/products/${id}`, payload)

export const deleteProduct = (api, id) => api.$delete(`/products/${id}`)
