<template>
  <v-container class="products-page py-10">
    <div class="page-header mb-8">
      <span class="page-eyebrow"> OUR COLLECTION </span>

      <h1>Our Products</h1>

      <p>Discover our selection of products.</p>
    </div>

    <v-divider class="mb-6" />

    <div v-if="loading" class="text-center py-16">
      <v-progress-circular indeterminate size="40" color="primary" />
    </div>

    <v-alert v-else-if="error_message" type="error" outlined>
      {{ error_message }}

      <v-btn text small @click="loadProducts(current_page)"> Retry </v-btn>
    </v-alert>

    <div v-else>
      <p class="products-count mb-6">{{ total }} products</p>

      <v-row v-if="products.length">
        <v-col v-for="product in products" :key="product.id" cols="12" sm="6" md="4" lg="3">
          <ProductCard :product="product" />
        </v-col>
      </v-row>

      <v-card v-else flat outlined class="text-center pa-12">
        <v-icon size="60" color="grey lighten-1"> mdi-package-variant </v-icon>

        <h2 class="text-h6 mt-4">No products found</h2>
      </v-card>
    </div>

    <v-pagination
      v-if="total_pages > 1"
      :value="current_page"
      :length="total_pages"
      :disabled="loading"
      :total-visible="7"
      color="#273c32"
      class="mt-8"
      @input="loadProducts"
    />
  </v-container>
</template>

<script>
import ProductCard from '@/components/product/ProductCard.vue'
import { getProductPage } from '@/api/products'

export default {
  components: {
    ProductCard,
  },

  data() {
    return {
      products: [],
      loading: true,
      error_message: '',
      current_page: 1,
      total_pages: 1,
      total: 0,
    }
  },

  mounted() {
    this.loadProducts()
  },

  methods: {
    async loadProducts(page = 1) {
      this.loading = true
      this.error_message = ''
      this.current_page = page

      try {
        const response = await getProductPage(this.$api, {
          page,
        })

        this.products = response.data
        this.current_page = response.pagination.page
        this.total_pages = response.pagination.totalPages
        this.total = response.pagination.total
      } catch (error) {
        this.error_message =
          error.response?.data?.message || error.message || 'Failed to load products.'
      } finally {
        this.loading = false
      }
    },
  },
}
</script>

<style scoped>
.products-page {
  max-width: 1440px;
}

.page-eyebrow {
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 3px;
  color: #78877d;
}

.page-header h1 {
  margin: 8px 0;
  font-size: clamp(28px, 4vw, 42px);
  font-weight: 700;
  color: #273c32;
}

.page-header p {
  font-size: 15px;
  color: #858980;
}

.products-count {
  font-size: 14px;
  color: #78877d;
}
</style>
