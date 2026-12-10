export const adaptProduct = (product) => {
  return {
    id: product.id,
    title: product.name,
    price: product.price,
    category: product.category,
    stock: product.stock,
    description: product.description ?? null,
    thumbnail: product.thumbnail ?? null,
    rating: product.rating,
    currency: product.currency,
    sku: product.sku,
    status: product.status,
    created_at: product.createdAt,
  }
}
