export const getProductPage = async (
  api,
  { page = 1, sortBy = 'sort', orderBy = 'ASC' } = {},
  config = {}
) => {
  const response = await api.$post(
    '/product',
    { sortBy, orderBy },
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

const createFormData = (payload) => {
  const body = new FormData()

  Object.entries(payload).forEach(([key, value]) => {
    if (value == null) return

    if (Array.isArray(value)) {
      value.forEach((item) => body.append(`${key}[]`, item))
    } else {
      body.append(key, value)
    }
  })

  return body
}

export const createProduct = (api, payload) => api.$post('/product/insert', createFormData(payload))

export const updateProduct = (api, id, payload) =>
  api.$post('/product/update', createFormData({ ...payload, id }))

export const deleteProduct = (api, id) =>
  api.$post('/product/delete', createFormData({ id, confirm_delete: 0 }))
