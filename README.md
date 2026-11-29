# MiniMarket

A responsive e-commerce application built with Nuxt.js, Vue.js, Vuetify, and JSON Server.

## Tech Stack

- Nuxt.js 2
- Vue.js 2
- Vuetify 2
- Vuex
- Axios
- JSON Server

## Getting Started

Install dependencies:

```bash
npm install
```

### Run the API

Open the first terminal:

```bash
node server.js
```

API URL: `http://localhost:3001`

### Run the Frontend

Open a second terminal:

```bash
npm run dev
```

Frontend URL: `http://localhost:3000`

**Note:** Both the API server and Nuxt application must be running simultaneously.

## Features

- Responsive homepage
- Product listing and details
- Product search and filtering
- Shopping cart
- Cart persistence with Local Storage

## Planned Features

- User authentication
- Admin dashboard
- Product management
- Order management
- Checkout

## Database

The project uses `db.json` as a local database.

To reset the sample data:

```bash
node seed-db.js
```

**Warning:** This command overwrites the existing database.

## Note

This project uses legacy versions of Nuxt 2, Vue 2, and Vuetify 2 for learning purposes.
