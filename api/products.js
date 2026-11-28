export const getProducts = ($axios) => {
  return $axios.$get('/products')
}

export const getProductById = ($axios, id) => {
  return $axios.$get(`/products/${id}`)
}
