import { adaptProduct } from '@/adapters/product.adapter'

export const getProductPage = async (api, params = {}, config = {}) => {
  const response = await api.$get('/products', {
    ...config,
    params,
  })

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
