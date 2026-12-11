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
            <ProductImage :src="product.thumbnail" :alt="product.title" height="360" />
          </div>
        </v-col>

        <v-col cols="12" md="6">
          <div class="detail-content">
            <div class="d-flex flex-wrap mb-4">
              <v-chip class="category-chip mr-2 mb-2">
                {{ product.category }}
              </v-chip>

              <v-chip :class="product.stock > 0 ? 'stock-chip' : 'out-stock-chip'" class="mb-2">
                {{ product.stock > 0 ? 'In Stock' : 'Out of Stock' }}
              </v-chip>
            </div>

            <h1 class="detail-title">
              {{ product.title }}
            </h1>

            <div class="d-flex align-center mb-5">
              <v-rating
                :value="product.rating"
                color="amber"
                background-color="grey lighten-2"
                half-increments
                readonly
                dense
                small
              />

              <span class="grey--text ml-2"> {{ product.rating }} / 5 </span>
            </div>

            <p v-if="product.description" class="detail-description">
              {{ product.description }}
            </p>

            <div class="product-information mb-6">
              <div class="information-row">
                <span>SKU</span>
                <strong>{{ product.sku }}</strong>
              </div>

              <div class="information-row">
                <span>Category</span>
                <strong>{{ product.category }}</strong>
              </div>

              <div class="information-row">
                <span>Status</span>

                <v-chip :color="product.status === 'active' ? 'success' : 'grey'" small outlined>
                  {{ product.status }}
                </v-chip>
              </div>

              <div class="information-row">
                <span>Available Stock</span>
                <strong>{{ product.stock }}</strong>
              </div>
            </div>

            <div class="detail-price">
              {{ formattedPrice }}
            </div>

            <p class="stock-text">{{ product.stock }} items available</p>

            <v-btn
              block
              large
              depressed
              class="detail-cart-button"
              :disabled="product.stock <= 0 || product.status !== 'active'"
              @click="addToCart"
            >
              <v-icon left>mdi-cart-plus</v-icon>
              Add to Cart
            </v-btn>

            <v-alert v-if="cart_message" :type="cart_message_type" dense text class="mt-4">
              {{ cart_message }}
            </v-alert>
          </div>
        </v-col>
      </v-row>
    </v-card>
  </v-container>
</template>

<script>
import { getProductById } from '@/api/products'
import ProductImage from '@/components/product/ProductImage.vue'
import { CART_RESULT_MESSAGES } from '@/constants/cart'
export default {
  components: {
    ProductImage,
  },

  async asyncData({ $api, params, error }) {
    const id = Number(params.id)

    if (!Number.isSafeInteger(id) || id <= 0) {
      return error({
        statusCode: 404,
        message: 'Invalid product ID.',
      })
    }

    try {
      const product = await getProductById($api, id)

      return {
        product,
      }
    } catch (err) {
      const statusCode = err.response?.status

      if (statusCode === 404) {
        return error({
          statusCode: 404,
          message: 'Product not found.',
        })
      }

      return error({
        statusCode: 500,
        message: 'Failed to load product details.',
      })
    }
  },

  data() {
    return {
      cart_message: '',
      cart_message_type: 'success',
    }
  },

  head() {
    return {
      title: `${this.product.title} | MiniMarket`,

      meta: [
        {
          hid: 'description',
          name: 'description',
          content: this.product.description || this.product.title,
        },
      ],
    }
  },

  computed: {
    formattedPrice() {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: this.product.currency || 'USD',
      }).format(this.product.price)
    },

    cartItem() {
      return this.$store.state.cart.find((item) => item.id === this.product.id)
    },

    cartQuantity() {
      return this.cartItem?.quantity || 0
    },
  },

  methods: {
    async addToCart() {
      this.cart_message = ''

      try {
        const result = await this.$store.dispatch('addToCart', this.product)

        this.cart_message = CART_RESULT_MESSAGES[result.code]

        this.cart_message_type = result.success ? 'success' : 'warning'
      } catch (error) {
        this.cart_message_type = 'error'
        this.cart_message = 'Failed to add product to your cart.'
      }
    },
  },
}
</script>

<style scoped>
.product-detail-container {
  max-width: 1200px;
}

.detail-card {
  border: 1px solid #e5e7eb;
  border-radius: 20px;
  overflow: hidden;
}

.detail-image-wrapper {
  padding: 32px;
}

.detail-content {
  padding: 40px;
}

.detail-title {
  font-size: 30px;
  font-weight: 700;
  line-height: 1.4;
  margin-bottom: 12px;
}

.detail-description {
  color: #64748b;
  line-height: 1.8;
  margin-bottom: 24px;
}

.category-chip {
  background-color: #eff6ff !important;
  color: #2563eb !important;
}

.stock-chip {
  background-color: #dcfce7 !important;
  color: #15803d !important;
}

.out-stock-chip {
  background-color: #fee2e2 !important;
  color: #dc2626 !important;
}

.product-information {
  padding: 8px 20px;
  border: 1px solid #e5e7eb;
  border-radius: 12px;
}

.information-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 14px 0;
  font-size: 14px;
}

.information-row:not(:last-child) {
  border-bottom: 1px solid #e5e7eb;
}

.information-row span {
  color: #64748b;
}

.detail-price {
  font-size: 32px;
  font-weight: 700;
  color: #2563eb;
  margin-bottom: 8px;
}

.stock-text {
  font-size: 14px;
  color: #64748b;
  margin-bottom: 24px;
}

.detail-cart-button {
  background-color: #2563eb !important;
  color: white !important;
  border-radius: 10px;
  text-transform: none;
  font-weight: 600;
}

@media (max-width: 959px) {
  .detail-image-wrapper {
    padding: 20px;
  }

  .detail-content {
    padding: 24px;
  }

  .detail-title {
    font-size: 24px;
  }
}
</style>
