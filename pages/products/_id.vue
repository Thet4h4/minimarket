<template>
  <v-container class="product-detail-container py-10">
    <v-btn text color="primary" to="/products" class="mb-6">
      <v-icon left>mdi-arrow-left</v-icon>
      Back to Products
    </v-btn>

    <v-card flat class="detail-card">
      <v-row align="center" no-gutters>
        <v-col cols="12" md="6">
          <div class="detail-image-wrapper">
            <v-img
              :src="product.thumbnail"
              height="360"
              contain
              class="detail-image"
            />
          </div>
        </v-col>

        <v-col cols="12" md="6">
          <div class="detail-content">
            <div class="d-flex flex-wrap mb-5">
              <v-chip class="category-chip mr-2 mb-2">
                {{ product.category }}
              </v-chip>

              <v-chip
                :class="product.stock > 0 ? 'stock-chip' : 'out-stock-chip'"
                class="mb-2"
              >
                {{ product.stock > 0 ? 'In Stock' : 'Out of Stock' }}
              </v-chip>
            </div>

            <h1 class="detail-title">
              {{ product.title }}
            </h1>

            <p class="detail-description">
              {{ product.description }}
            </p>

            <div class="detail-price">
              ${{ Number(product.price).toFixed(2) }}
            </div>

            <p class="stock-text">{{ product.stock }} items available</p>

            <v-btn
              block
              large
              depressed
              class="detail-cart-button"
              :disabled="product.stock <= 0"
              @click="addToCart"
            >
              <v-icon left>mdi-cart-plus</v-icon>
              Add to Cart
            </v-btn>

            <v-alert v-if="cartMessage" type="success" dense text class="mt-4">
              {{ cartMessage }}
            </v-alert>
          </div>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script>
import { getProductById } from '@/api/products'

export default {
  async asyncData({ $axios, params, error }) {
    try {
      const product = await getProductById($axios, params.id)
      return { product }
    } catch (err) {
      error({
        statusCode: 404,
        message: 'Product not found.',
      })
    }
  },

  data() {
    return {
      cartMessage: '',
    }
  },
  head() {
    return {
      title: `${this.product.title} | MiniMarket`,
      meta: [
        {
          hid: 'description',
          name: 'description',
          content: this.product.description,
        },
      ],
    }
  },
  methods: {
    addToCart() {
      this.$store.dispatch('addToCart', this.product)
      this.cartMessage = 'Product added to your cart!'
    },
  },
}
</script>

<style scoped>
.product-detail-container {
  max-width: 68.75rem;
}

.detail-card {
  border: 1px solid #edf0f4;
  border-radius: 1.25rem;
  overflow: hidden;
}

.detail-image-wrapper {
  padding: clamp(1rem, 3vw, 1.75rem);
  background: #f8fafc;
}

.detail-image {
  max-width: 100%;
}

.detail-content {
  padding: clamp(1.5rem, 3vw, 2.25rem);
}

.detail-title {
  color: #172554;
  font-size: clamp(1.6rem, 3vw, 2rem);
  font-weight: 800;
  line-height: 1.3;
}

.detail-description {
  margin-top: 1.125rem;
  color: #64748b;
  font-size: 1rem;
  line-height: 1.9;
}

.detail-price {
  margin-top: 1.5rem;
  color: #0891b2;
  font-size: clamp(1.6rem, 3vw, 1.875rem);
  font-weight: 800;
}

.stock-text {
  margin-top: 0.5rem;
  color: #64748b;
  font-size: 0.875rem;
}

.category-chip {
  background: #dbeafe !important;
  color: #1d4ed8 !important;
  font-weight: 700;
  text-transform: capitalize;
}

.stock-chip {
  background: #cffafe !important;
  color: #0e7490 !important;
}

.out-stock-chip {
  background: #fee2e2 !important;
  color: #b91c1c !important;
}

.detail-cart-button {
  margin-top: 1.375rem;
  min-height: 3.125rem !important;
  border-radius: 0.6875rem;
  background: #258653 !important;
  color: white !important;
  font-weight: 700;
  text-transform: none;
  letter-spacing: 0;
}

.detail-cart-button:hover {
  background: #1d7044 !important;
}

@media (max-width: 600px) {
  .detail-image {
    height: 260px !important;
  }
}
</style>
