export const isProductAvailable = (product) => {
  return product?.status === 'active' && product.stock > 0
}
