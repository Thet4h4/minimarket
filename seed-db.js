const fs = require('fs')
const path = require('path')

const dbPath = path.join(__dirname, 'db.json')

const database = {
  products: [
    {
      id: 1,
      title: 'Wireless Headphones',
      description: 'High quality wireless headphones.',
      price: 89.99,
      category: 'electronics',
      thumbnail: 'https://placehold.co/600x600?text=Headphones',
      stock: 20,
    },
    {
      id: 2,
      title: 'Classic T-Shirt',
      description: 'Comfortable cotton t-shirt.',
      price: 24.99,
      category: 'fashion',
      thumbnail: 'https://placehold.co/600x600?text=T-Shirt',
      stock: 35,
    },
    {
      id: 3,
      title: 'Smart Watch',
      description: 'Modern smartwatch with fitness tracking.',
      price: 129.99,
      category: 'electronics',
      thumbnail: 'https://placehold.co/600x600?text=Smart+Watch',
      stock: 15,
    },
    {
      id: 4,
      title: 'Running Sneakers',
      description: 'Lightweight sneakers for everyday comfort.',
      price: 74.99,
      category: 'fashion',
      thumbnail: 'https://placehold.co/600x600?text=Sneakers',
      stock: 22,
    },
    {
      id: 5,
      title: 'Travel Backpack',
      description: 'Spacious backpack for travel and daily use.',
      price: 59.99,
      category: 'accessories',
      thumbnail: 'https://placehold.co/600x600?text=Backpack',
      stock: 18,
    },
    {
      id: 6,
      title: 'Wireless Earbuds',
      description: 'Compact wireless earbuds with clear sound.',
      price: 89.99,
      category: 'electronics',
      thumbnail: 'https://placehold.co/600x600?text=Earbuds',
      stock: 30,
    },
    {
      id: 7,
      title: 'Cotton T-Shirt',
      description: 'Soft cotton t-shirt.',
      price: 24.99,
      category: 'fashion',
      thumbnail: 'https://placehold.co/600x600?text=Cotton+T-Shirt',
      stock: 40,
    },
    {
      id: 8,
      title: 'Gaming Controller',
      description: 'Ergonomic wireless gaming controller.',
      price: 59.99,
      category: 'gaming',
      thumbnail: 'https://placehold.co/600x600?text=Controller',
      stock: 12,
    },
    {
      id: 9,
      title: 'Bluetooth Speaker',
      description: 'Portable Bluetooth speaker.',
      price: 34.99,
      category: 'electronics',
      thumbnail: 'https://placehold.co/600x600?text=Speaker',
      stock: 25,
    },
    {
      id: 10,
      title: 'Sunglasses',
      description: 'Classic sunglasses.',
      price: 29.99,
      category: 'accessories',
      thumbnail: 'https://placehold.co/600x600?text=Sunglasses',
      stock: 20,
    },
    {
      id: 11,
      title: 'Coffee Maker',
      description: 'Compact home coffee maker.',
      price: 49.99,
      category: 'home',
      thumbnail: 'https://placehold.co/600x600?text=Coffee+Maker',
      stock: 10,
    },
    {
      id: 12,
      title: 'Water Bottle',
      description: 'Reusable insulated water bottle.',
      price: 19.99,
      category: 'home',
      thumbnail: 'https://placehold.co/600x600?text=Water+Bottle',
      stock: 35,
    },
  ],
  categories: [],
  users: [],
  orders: [],
}

fs.writeFileSync(dbPath, JSON.stringify(database, null, 2), 'utf8')

console.log('Database seeded successfully!')
console.log('Products count:', database.products.length)
console.log('Database path:', dbPath)
