<template>
  <v-dialog :value="value" max-width="520" @input="handleDialogInput">
    <v-card class="quick-view-card">
      <!-- Header -->
      <div class="quick-view-header">
        <div class="quick-view-heading">
          <v-icon small color="primary"> mdi-eye-outline </v-icon>

          <span>Product Quick View</span>
        </div>

        <v-btn icon small @click="closeDialog">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </div>

      <v-divider />

      <!-- Product Image -->
      <div class="quick-view-image">
        <ProductImage :src="product.thumbnail" :alt="product.title" height="220" />
      </div>

      <!-- Product Content -->
      <div class="quick-view-content">
        <div class="product-badges">
          <span class="category-badge">
            {{ product.category }}
          </span>

          <span class="availability-badge" :class="{ unavailable: !isAvailable }">
            <v-icon size="16" :color="isAvailable ? 'success' : 'error'">
              {{ isAvailable ? 'mdi-check-circle-outline' : 'mdi-close-circle-outline' }}
            </v-icon>

            {{ isAvailable ? 'In Stock' : 'Unavailable' }}
          </span>
        </div>

        <h2 class="product-title">
          {{ product.title }}
        </h2>

        <div v-if="product.rating != null" class="product-rating">
          <v-rating
            :value="product.rating"
            color="amber"
            background-color="grey lighten-2"
            half-increments
            readonly
            dense
            small
          />

          <span>{{ product.rating }} / 5</span>
        </div>

        <p v-if="product.description" class="product-description">
          {{ product.description }}
        </p>

        <div class="product-meta">
          <span>
            {{ isAvailable ? `${product.stock} items available` : 'Currently unavailable' }}
          </span>
        </div>

        <v-divider class="my-5" />

        <!-- Price -->
        <div class="price-section">
          <div>
            <span class="price-label"> Product Price </span>

            <div class="product-price">
              {{ formattedPrice }}
            </div>
          </div>

          <div v-if="cartQuantity > 0" class="cart-quantity">
            <v-icon small color="primary"> mdi-cart-outline </v-icon>

            {{ cartQuantity }} in cart
          </div>
        </div>

        <!-- Actions -->
        <div class="product-actions">
          <v-btn
            block
            depressed
            large
            color="primary"
            class="action-button add-cart-button"
            :disabled="!canAddToCart"
            @click="addToCart"
          >
            <v-icon left size="20"> mdi-cart-plus </v-icon>

            Add to Cart
          </v-btn>

          <v-btn
            block
            outlined
            large
            color="primary"
            class="action-button details-button"
            :to="`/products/${product.id}`"
            @click="closeDialog"
          >
            View Full Details

            <v-icon right size="18"> mdi-arrow-right </v-icon>
          </v-btn>
        </div>

        <!-- Fixed Feedback Area -->
        <div class="feedback-area" role="status" aria-live="polite">
          <transition name="feedback">
            <div
              v-if="feedbackMessage"
              :key="feedbackMessage"
              class="feedback-message"
              :class="feedbackColor"
            >
              <v-icon small :color="feedbackColor">
                {{ feedbackIcon }}
              </v-icon>

              <span>{{ feedbackMessage }}</span>
            </div>
          </transition>
        </div>
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
import ProductImage from '@/components/product/ProductImage.vue'
import { CART_RESULT_MESSAGES } from '@/constants/cart'
import { isProductAvailable } from '@/utils/product'

const FEEDBACK_DURATION = 2500

export default {
  components: {
    ProductImage,
  },

  props: {
    value: {
      type: Boolean,
      default: false,
    },

    product: {
      type: Object,
      required: true,
    },
  },

  data() {
    return {
      cart_message: '',
      cart_message_type: 'success',
      feedback_timer: null,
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

    isAvailable() {
      return isProductAvailable(this.product)
    },

    canAddToCart() {
      return this.isAvailable && this.cartQuantity < this.product.stock
    },

    feedbackMessage() {
      if (this.cart_message) {
        return this.cart_message
      }

      if (!this.isAvailable) {
        return 'This product is currently unavailable.'
      }

      if (!this.canAddToCart) {
        return 'Maximum available stock reached.'
      }

      return ''
    },

    feedbackColor() {
      if (this.cart_message) {
        return this.cart_message_type
      }

      return 'warning'
    },

    feedbackIcon() {
      const icons = {
        success: 'mdi-check-circle-outline',
        warning: 'mdi-alert-circle-outline',
        error: 'mdi-close-circle-outline',
      }

      return icons[this.feedbackColor]
    },
  },

  watch: {
    value(isOpen) {
      if (!isOpen) {
        this.clearFeedback()
      }
    },

    'product.id'() {
      this.clearFeedback()
    },
  },

  beforeDestroy() {
    clearTimeout(this.feedback_timer)
  },

  methods: {
    handleDialogInput(value) {
      this.$emit('input', value)
    },

    closeDialog() {
      this.clearFeedback()
      this.$emit('input', false)
    },

    clearFeedback() {
      clearTimeout(this.feedback_timer)

      this.feedback_timer = null
      this.cart_message = ''
      this.cart_message_type = 'success'
    },

    showFeedback(message, type = 'success') {
      this.clearFeedback()

      this.cart_message = message
      this.cart_message_type = type

      this.feedback_timer = setTimeout(() => {
        this.clearFeedback()
      }, FEEDBACK_DURATION)
    },

    async addToCart() {
      if (!this.canAddToCart) {
        return
      }

      try {
        const result = await this.$store.dispatch('addToCart', this.product)

        const message = CART_RESULT_MESSAGES[result.code] || 'Unable to add product to your cart.'

        this.showFeedback(message, result.success ? 'success' : 'warning')
      } catch (error) {
        this.showFeedback('Failed to add product to your cart.', 'error')
      }
    },
  },
}
</script>

<style scoped>
.quick-view-card {
  border-radius: 24px !important;
  overflow: hidden;
}

/* Header */

.quick-view-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px;
}

.quick-view-heading {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #64748b;
}

/* Image */

.quick-view-image {
  padding: 20px 24px 0;
}

.quick-view-image > * {
  border-radius: 16px;
  overflow: hidden;
}

/* Content */

.quick-view-content {
  padding: 24px 24px 12px;
}

.product-badges {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 14px;
}

.category-badge {
  padding: 5px 12px;
  border-radius: 8px;
  background-color: #eff6ff;
  color: #2563eb;
  font-size: 12px;
  font-weight: 600;
}

.availability-badge {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #15803d;
  font-size: 12px;
  font-weight: 500;
}

.availability-badge.unavailable {
  color: #dc2626;
}

.product-title {
  font-size: 25px;
  font-weight: 700;
  line-height: 1.4;
  margin-bottom: 8px;
}

.product-rating {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 16px;
}

.product-rating span {
  color: #64748b;
  font-size: 13px;
}

.product-description {
  font-size: 14px;
  line-height: 1.8;
  color: #64748b;
}

.product-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  font-size: 12px;
  color: #94a3b8;
}

/* Price */

.price-section {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 24px;
}

.price-label {
  font-size: 12px;
  font-weight: 500;
  color: #64748b;
}

.product-price {
  font-size: 30px;
  font-weight: 700;
  color: #2563eb;
  line-height: 1.4;
}

.cart-quantity {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 12px;
  background-color: #eff6ff;
  color: #2563eb;
  border-radius: 8px;
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
}

/* Actions */

.product-actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.action-button {
  min-height: 48px;
  border-radius: 12px;
  text-transform: none;
  letter-spacing: 0;
  font-weight: 600;
  font-size: 14px;
}

.details-button {
  border-color: #dbeafe;
}

/* Feedback */

.feedback-area {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  height: 40px;
}

.feedback-message {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 12px;
  font-weight: 500;
}

.feedback-message.success {
  color: #15803d;
  background-color: transparent !important;
}

.feedback-message.warning {
  color: #b45309;
  background-color: transparent !important;
}

.feedback-message.error {
  color: #dc2626;
  background-color: transparent !important;
}

.feedback-enter-active,
.feedback-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.feedback-enter,
.feedback-leave-to {
  opacity: 0;
  transform: translateY(4px);
}

/* Responsive */

@media (max-width: 600px) {
  .quick-view-header {
    padding: 14px 18px;
  }

  .quick-view-image {
    padding: 16px 18px 0;
  }

  .quick-view-content {
    padding: 20px 18px 8px;
  }

  .product-title {
    font-size: 22px;
  }

  .product-price {
    font-size: 26px;
  }
}
</style>
