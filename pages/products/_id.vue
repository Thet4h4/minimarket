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

  methods: {
    addToCart() {
      this.$store.dispatch('addToCart', this.product)
      this.cartMessage = 'Product added to your cart!'
    },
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
}
</script>

<style scoped>
.product-detail-container {
  max-width: 1100px;
}

.detail-card {
  border: 1px solid #edf0ed;
  border-radius: 20px;
  overflow: hidden;
}

.detail-image-wrapper {
  padding: 28px;
  background: #fafcf9;
}

.detail-image {
  max-width: 100%;
}

.detail-content {
  padding: 36px;
}

.detail-title {
  color: #25352b;
  font-size: 32px;
  font-weight: 800;
  line-height: 1.3;
}

.detail-description {
  margin-top: 18px;
  color: #69766d;
  font-size: 16px;
  line-height: 1.9;
}

.detail-price {
  margin-top: 24px;
  color: #218653;
  font-size: 30px;
  font-weight: 800;
}

.stock-text {
  margin-top: 8px;
  color: #7b887e;
  font-size: 14px;
}

.category-chip {
  background: #e9f5ed !important;
  color: #287849 !important;
  font-weight: 700;
  text-transform: capitalize;
}

.stock-chip {
  background: #e5f5eb !important;
  color: #21834b !important;
}

.out-stock-chip {
  background: #fff0ef !important;
  color: #c43d3d !important;
}

.detail-cart-button {
  margin-top: 22px;
  height: 50px !important;
  border-radius: 11px;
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
  .detail-content {
    padding: 24px;
  }

  .detail-title {
    font-size: 25px;
  }

  .detail-image-wrapper {
    padding: 16px;
  }

  .detail-image {
    height: 260px !important;
  }
}
</style>
