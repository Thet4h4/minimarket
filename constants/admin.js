export const ADMIN_GROUPS = [
  {
    title: 'Management',
    items: [
      {
        title: 'Products',
        icon: 'mdi-package-variant',
        path: '/admin/products',
        description: 'Manage products.',
      },
      {
        title: 'Orders',
        icon: 'mdi-shopping-outline',
        path: '/admin/orders',
        description: 'Manage orders.',
      },
      {
        title: 'Users',
        icon: 'mdi-account-group-outline',
        path: '/admin/users',
        description: 'Manage users.',
      },
    ],
  },
]

export const ADMIN_SECTIONS = ADMIN_GROUPS.reduce(
  (sections, group) => [...sections, ...group.items],
  []
)
