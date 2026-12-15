export const isProductAvailable = (product) => {
  return product?.status === 'active' && product.stock > 0
}
export const hasProductDiscount = (product) => {
  const base = product?.base_price
  const discounted = product?.discounted_base_price

  return (
    base != null &&
    discounted != null &&
    base !== '' &&
    discounted !== '' &&
    Number.isFinite(Number(base)) &&
    Number.isFinite(Number(discounted)) &&
    Number(discounted) < Number(base)
  )
}

export const getProductPrice = (product) => {
  return hasProductDiscount(product) ? product.discounted_base_price : product?.base_price ?? null
}

export const formatProductPrice = (value) => {
  if (value == null || value === '') {
    return 'Price unavailable'
  }

  const price = Number(value)

  if (!Number.isFinite(price)) {
    return 'Price unavailable'
  }

  return price.toLocaleString('en-US')
}

export const getProductSaleType = (product) => {
  const retail = Number(product.has_single_sell) === 1
  const wholesale = Number(product.has_whole_sell) === 1

  if (retail && wholesale) return 'Retail · Wholesale'
  if (retail) return 'Retail'
  if (wholesale) return 'Wholesale'

  return 'Sale type unavailable'
}

export const resolveProductImage = (path, baseUrl = '') => {
  if (typeof path !== 'string' || !path.trim()) {
    return null
  }

  try {
    const url = /^https:\/\//i.test(path)
      ? new URL(path)
      : baseUrl
      ? new URL(path.replace(/^\/+/, ''), `${baseUrl.replace(/\/+$/, '')}/`)
      : null

    return url?.protocol === 'https:' ? url.href : null
  } catch {
    return null
  }
}
