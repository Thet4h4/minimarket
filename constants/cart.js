export const CART_RESULT_CODES = Object.freeze({
  PRODUCT_ADDED: 'PRODUCT_ADDED',
  PRODUCT_UNAVAILABLE: 'PRODUCT_UNAVAILABLE',
  STOCK_LIMIT_REACHED: 'STOCK_LIMIT_REACHED',
  INVALID_PRODUCT: 'INVALID_PRODUCT',
  INVALID_QUANTITY: 'INVALID_QUANTITY',
  ITEM_NOT_FOUND: 'ITEM_NOT_FOUND',
  QUANTITY_UPDATED: 'QUANTITY_UPDATED',
  PRODUCT_REMOVED: 'PRODUCT_REMOVED',
  CART_CLEARED: 'CART_CLEARED',
})

export const CART_RESULT_MESSAGES = Object.freeze({
  [CART_RESULT_CODES.PRODUCT_ADDED]: 'Successfully added to your cart!',

  [CART_RESULT_CODES.PRODUCT_UNAVAILABLE]: 'This product is currently unavailable.',

  [CART_RESULT_CODES.STOCK_LIMIT_REACHED]: 'Maximum available stock reached.',

  [CART_RESULT_CODES.INVALID_PRODUCT]: 'Invalid product information.',

  [CART_RESULT_CODES.INVALID_QUANTITY]: 'Invalid product quantity.',

  [CART_RESULT_CODES.ITEM_NOT_FOUND]: 'Product not found in your cart.',

  [CART_RESULT_CODES.QUANTITY_UPDATED]: 'Product quantity updated.',

  [CART_RESULT_CODES.PRODUCT_REMOVED]: 'Product removed from your cart.',

  [CART_RESULT_CODES.CART_CLEARED]: 'Your cart has been cleared.',
})
