<template>
  <v-container class="cart-container py-10">
    <div class="mb-8">
      <h1 class="text-h4 font-weight-bold">Shopping Cart</h1>

      <p class="grey--text mt-2">Review and manage your selected products.</p>
    </div>

    <v-row v-if="cart.length">
      <v-col cols="12" md="8">
        <div class="cart-header mb-4">
          <span class="font-weight-medium"> {{ cartUniqueCount }} products </span>

          <v-btn text small color="error" @click="confirm_clear = true">
            <v-icon left small> mdi-delete-outline </v-icon>

            Clear Cart
          </v-btn>
        </div>

        <v-card v-for="item in cart" :key="item.id" outlined class="cart-item mb-4">
          <div class="cart-item-content">
            <ProductImage :src="item.thumbnail" :alt="item.title" height="110" class="cart-image" />

            <div class="cart-item-info">
              <span class="category-label">
                {{ item.category }}
              </span>

              <nuxt-link :to="`/products/${item.id}`" class="product-title">
                {{ item.title }}
              </nuxt-link>

              <span class="unit-price">
                {{ formatPrice(item.price, item.currency) }}
              </span>

              <span v-if="!isAvailable(item)" class="error--text text-caption">
                Product unavailable
              </span>

              <span v-else class="grey--text text-caption"> {{ item.stock }} available </span>
            </div>

            <div class="cart-item-actions">
              <div class="quantity-control">
                <v-btn icon small :disabled="item.quantity <= 1" @click="changeQuantity(item, -1)">
                  <v-icon small>mdi-minus</v-icon>
                </v-btn>

                <span class="quantity-value">
                  {{ item.quantity }}
                </span>

                <v-btn
                  icon
                  small
                  :disabled="!isAvailable(item) || item.quantity >= item.stock"
                  @click="changeQuantity(item, 1)"
                >
                  <v-icon small>mdi-plus</v-icon>
                </v-btn>
              </div>

              <strong class="item-total">
                {{ formatPrice(item.price * item.quantity, item.currency) }}
              </strong>

              <v-btn
                icon
                small
                color="error"
                aria-label="Remove product"
                @click="removeItem(item.id)"
              >
                <v-icon small> mdi-delete-outline </v-icon>
              </v-btn>
            </div>
          </div>
        </v-card>
      </v-col>

      <!-- Order Summary -->
      <v-col cols="12" md="4">
        <v-card outlined class="order-summary pa-6">
          <h2 class="text-h6 font-weight-bold mb-6">Order Summary</h2>

          <div class="summary-row">
            <span>Products</span>
            <strong>{{ cartUniqueCount }}</strong>
          </div>

          <div class="summary-row">
            <span>Total quantity</span>
            <strong>{{ cartCount }}</strong>
          </div>

          <div class="summary-row">
            <span>Subtotal</span>
            <strong>{{ formatPrice(cartTotal) }}</strong>
          </div>

          <div class="summary-row">
            <span>Shipping</span>
            <span>Not calculated</span>
          </div>

          <v-divider class="my-5" />

          <div class="summary-row total-row">
            <span>Total</span>

            <strong>
              {{ formatPrice(cartTotal) }}
            </strong>
          </div>

          <v-btn block large depressed color="primary" class="checkout-button mt-5" disabled>
            Proceed to Checkout
          </v-btn>

          <v-btn block text color="primary" class="mt-3" to="/products">
            <v-icon left small> mdi-arrow-left </v-icon>

            Continue Shopping
          </v-btn>
        </v-card>
      </v-col>
    </v-row>

    <!-- Empty Cart -->
    <v-card v-else outlined class="empty-cart text-center">
      <div class="empty-cart-icon">
        <v-icon size="64" color="primary"> mdi-cart-outline </v-icon>
      </div>

      <h2 class="text-h5 font-weight-bold mt-5">Your cart is empty</h2>

      <p class="grey--text mt-3 mb-6">Discover our products and find something you love.</p>

      <v-btn large depressed color="primary" to="/products">
        Browse Products

        <v-icon right> mdi-arrow-right </v-icon>
      </v-btn>
    </v-card>

    <!-- Clear Cart Confirmation -->
    <v-dialog v-model="confirm_clear" max-width="400">
      <v-card class="pa-5 rounded-xl">
        <v-card-title class="px-0"> Clear your cart? </v-card-title>

        <v-card-text class="px-0"> All products will be removed from your cart. </v-card-text>

        <v-card-actions class="px-0">
          <v-spacer />

          <v-btn text @click="confirm_clear = false"> Cancel </v-btn>

          <v-btn depressed color="error" @click="clearCart"> Clear Cart </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>

    <!-- Feedback -->
    <v-snackbar v-model="snackbar" :color="snackbar_color" :timeout="2500" bottom>
      {{ snackbar_message }}

      <template #action="{ attrs }">
        <v-btn text v-bind="attrs" @click="snackbar = false"> Close </v-btn>
      </template>
    </v-snackbar>
  </v-container>
</template>

<script>
import ProductImage from '@/components/product/ProductImage.vue'
import { CART_RESULT_MESSAGES } from '@/constants/cart'
import { isProductAvailable } from '@/utils/product'

export default {
  // middleware: 'auth',

  components: {
    ProductImage,
  },

  data() {
    return {
      confirm_clear: false,
      snackbar: false,
      snackbar_message: '',
      snackbar_color: 'success',
    }
  },

  computed: {
    cart() {
      return this.$store.state.cart
    },

    cartCount() {
      return this.$store.getters.cartCount
    },

    cartUniqueCount() {
      return this.$store.getters.cartUniqueCount
    },

    cartTotal() {
      return this.$store.getters.cartTotal
    },
  },

  methods: {
    isAvailable(product) {
      return isProductAvailable(product)
    },

    formatPrice(price, currency = 'USD') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
      }).format(price)
    },

    showFeedback(message, color = 'success') {
      this.snackbar_message = message
      this.snackbar_color = color
      this.snackbar = true
    },

    handleResult(result) {
      this.showFeedback(
        CART_RESULT_MESSAGES[result.code] || 'Unable to complete the operation.',
        result.success ? 'success' : 'warning'
      )
    },

    async changeQuantity(item, amount) {
      try {
        const result = await this.$store.dispatch('updateQuantity', {
          id: item.id,
          quantity: item.quantity + amount,
        })

        if (!result.success) {
          this.handleResult(result)
        }
      } catch (error) {
        this.showFeedback('Failed to update quantity.', 'error')
      }
    },

    async removeItem(id) {
      try {
        const result = await this.$store.dispatch('removeFromCart', id)

        this.handleResult(result)
      } catch (error) {
        this.showFeedback('Failed to remove product.', 'error')
      }
    },

    async clearCart() {
      try {
        const result = await this.$store.dispatch('clearCart')

        this.confirm_clear = false
        this.handleResult(result)
      } catch (error) {
        this.showFeedback('Failed to clear your cart.', 'error')
      }
    },
  },
}
</script>

<style scoped>
.cart-container {
  max-width: 1250px;
}

.cart-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.cart-item {
  border-radius: 16px !important;
}

.cart-item-content {
  display: flex;
  align-items: center;
  gap: 20px;
  padding: 20px;
}

.cart-image {
  flex: 0 0 110px;
  width: 110px;
  border-radius: 12px;
  overflow: hidden;
}

.cart-item-info {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.category-label {
  color: #2563eb;
  font-size: 12px;
  font-weight: 600;
}

.product-title {
  color: inherit;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  overflow-wrap: anywhere;
}

.product-title:hover {
  color: #2563eb;
}

.unit-price {
  color: #64748b;
  font-size: 14px;
}

.cart-item-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 12px;
}

.quantity-control {
  display: flex;
  align-items: center;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  padding: 4px;
}

.quantity-value {
  min-width: 32px;
  text-align: center;
  font-size: 14px;
  font-weight: 600;
}

.item-total {
  color: #2563eb;
  font-size: 16px;
}

.order-summary {
  position: sticky;
  top: 90px;
  border-radius: 16px !important;
}

.summary-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
  color: #64748b;
  font-size: 14px;
}

.total-row {
  font-size: 18px;
  font-weight: 600;
}

.total-row strong {
  color: #2563eb;
  font-size: 24px;
}

.checkout-button {
  min-height: 48px;
  border-radius: 10px;
  text-transform: none;
}

.empty-cart {
  padding: 64px 24px;
  border-radius: 20px !important;
}

.empty-cart-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 120px;
  height: 120px;
  margin: 0 auto;
  border-radius: 50%;
  background-color: #eff6ff;
}

@media (max-width: 600px) {
  .cart-item-content {
    flex-wrap: wrap;
    gap: 12px;
    padding: 16px;
  }

  .cart-image {
    flex-basis: 80px;
    width: 80px;
  }

  .cart-item-actions {
    width: 100%;
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    padding-top: 12px;
    border-top: 1px solid #e2e8f0;
  }

  .order-summary {
    position: static;
  }
}
</style>
