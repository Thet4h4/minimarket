export const getProductPage = async (
  api,
  { page = 1, sortBy = 'sort', orderBy = 'ASC' } = {},
  config = {}
) => {
  const response = await api.$post(
    '/product',
    {
      sortBy,
      orderBy,
    },
    {
      ...config,
      params: {
        ...config.params,
        page,
      },
    }
  )

  const model = response.data?.model

  if (!model || !Array.isArray(model.data)) {
    throw new Error('Invalid product list response.')
  }

  return {
    data: model.data,
    pagination: {
      page: model.current_page,
      total: model.total,
      pageSize: model.per_page,
      totalPages: model.last_page,
    },
  }
}

export const getProductById = async (api, id, config = {}) => {
  const body = new FormData()

  body.append('id', id)

  const response = await api.$post('/product/show', body, config)

  const product = response.data?.data

  if (!product?.id) {
    throw new Error('Invalid product details response.')
  }

  return product
}

export const createProduct = (api, payload) => api.$post('/products', payload)

export const updateProduct = (api, id, payload) => api.$patch(`/products/${id}`, payload)

export const deleteProduct = (api, id) => api.$delete(`/products/${id}`)
