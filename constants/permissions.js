export const PERMISSIONS = {
  PRODUCTS: {
    INDEX: 'products/index',
    INSERT: 'products/insert',
    UPDATE: 'products/update',
    DELETE: 'products/delete',
  },

  USERS: {
    INDEX: 'user/index',
    INSERT: 'user/insert',
    UPDATE: 'user/update',
    DELETE: 'user/delete',
  },

  BASKETS: {
    INDEX: 'baskets/index',
    INSERT: 'baskets/insert',
    UPDATE: 'baskets/update',
    DELETE: 'baskets/delete',
  },

  ROLES: {
    INDEX: 'role/index',
    INSERT: 'role/insert',
    UPDATE: 'role/update',
    DELETE: 'role/delete',
    ASSIGN: 'role/assign',
  },
}
export const ADMIN_PAGE_PERMISSIONS = {
  '/admin/products': PERMISSIONS.PRODUCTS.INDEX,
  '/admin/users': PERMISSIONS.USERS.INDEX,
  '/admin/orders': PERMISSIONS.BASKETS.INDEX,
}
