<template>
  <v-container class="py-10">
    <div class="mb-8">
      <h1 class="text-h4 font-weight-bold">Our Products</h1>

      <p class="grey--text mt-2">
        Discover our latest products and find what you need.
      </p>
    </div>

    <v-row class="mb-6">
      <v-col cols="12" md="8">
        <v-text-field
          v-model="search"
          outlined
          dense
          clearable
          hide-details
          prepend-inner-icon="mdi-magnify"
          label="Search products..."
        />
      </v-col>

      <v-col cols="12" md="4">
        <v-select
          v-model="selectedCategory"
          :items="categories"
          outlined
          dense
          clearable
          hide-details
          label="Filter by category"
        />
      </v-col>
    </v-row>

    <v-row v-if="filteredProducts.length">
      <v-col
        v-for="product in filteredProducts"
        :key="product.id"
        cols="12"
        sm="6"
        md="4"
        lg="3"
      >
        <ProductCard :product="product" />
      </v-col>
    </v-row>

    <v-card v-else outlined class="pa-10 text-center">
      <v-icon size="60" color="grey lighten-1"> mdi-package-variant </v-icon>

      <h2 class="text-h6 mt-4">No products found</h2>

      <p class="grey--text mt-2">Try changing your search or category.</p>
    </v-card>
  </v-container>
</template>

<script>
import { getProducts } from '@/api/products'

export default {
  async asyncData({ $axios, error, query }) {
    try {
      const products = await getProducts($axios)

      return {
        products,
        selectedCategory: query.category || null,
      }
    } catch (err) {
      error({
        statusCode: 500,
        message: 'Failed to load products.',
      })
    }
  },

  data() {
    return {
      search: '',
    }
  },

  computed: {
    categories() {
      return [...new Set(this.products.map((product) => product.category))]
    },

    filteredProducts() {
      return this.products.filter((product) => {
        const matchesSearch = product.title
          .toLowerCase()
          .includes((this.search || '').toLowerCase())

        const matchesCategory =
          !this.selectedCategory || product.category === this.selectedCategory

        return matchesSearch && matchesCategory
      })
    },
  },
}
</script>
