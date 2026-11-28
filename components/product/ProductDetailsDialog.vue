<template>
  <v-dialog
    :value="value"
    max-width="850"
    scrollable
    @click:outside="$emit('input', false)"
    @keydown.esc="$emit('input', false)"
  >
    <v-card class="details-dialog">
      <v-btn icon class="close-button" @click="$emit('input', false)">
        <v-icon>mdi-close</v-icon>
      </v-btn>

      <v-row no-gutters>
        <v-col cols="12" md="5">
          <div class="dialog-image-wrapper">
            <v-img :src="product.thumbnail" height="320" contain />
          </div>
        </v-col>

        <v-col cols="12" md="7">
          <div class="dialog-content">
            <div class="d-flex flex-wrap mb-4">
              <v-chip class="category-chip mr-2 mb-2" small>
                {{ product.category }}
              </v-chip>

              <v-chip
                small
                :class="product.stock > 0 ? 'stock-chip' : 'out-stock-chip'"
                class="mb-2"
              >
                {{ product.stock > 0 ? 'In Stock' : 'Out of Stock' }}
              </v-chip>
            </div>

            <h2 class="dialog-title">
              {{ product.title }}
            </h2>

            <p class="dialog-description">
              {{ product.description }}
            </p>

            <div class="dialog-price">
              ${{ Number(product.price).toFixed(2) }}
            </div>

            <p class="stock-text">{{ product.stock }} items available</p>

            <v-btn
              block
              large
              depressed
              class="dialog-cart-button"
              :class="isInCart ? 'added-button' : 'add-button'"
              :disabled="product.stock <= 0"
              @click="addToCart"
            >
              <v-icon left>
                {{ isInCart ? 'mdi-check-circle' : 'mdi-cart-plus' }}
              </v-icon>

              {{ isInCart ? `Added to Cart (${cartQuantity})` : 'Add to Cart' }}
            </v-btn>

            <v-alert v-if="cartMessage" type="success" dense text class="mt-4">
              {{ cartMessage }}
            </v-alert>
          </div>
        </v-col>
      </v-row>
    </v-card>
  </v-dialog>
</template>

<script>
export default {
  props: {
    value: {
      type: Boolean,
      default: false,
    },
    product: {
      type: Object,
      default: () => ({}),
    },
  },

  data() {
    return {
      cartMessage: '',
    }
  },

  computed: {
    cartItem() {
      return this.$store.state.cart.find((item) => item.id === this.product.id)
    },

    isInCart() {
      return Boolean(this.cartItem)
    },

    cartQuantity() {
      return this.cartItem ? this.cartItem.quantity : 0
    },
  },

  watch: {
    value(isOpen) {
      if (isOpen) {
        this.cartMessage = ''
      }
    },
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
.details-dialog {
  border-radius: 20px;
  overflow: hidden;
  background: #ffffff;
}

.close-button {
  position: absolute;
  top: 10px;
  right: 10px;
  z-index: 5;
  background: #ffffff;
}

.dialog-image-wrapper {
  width: 100%;
  min-height: 320px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: #f1f5f9;
}

.dialog-image-wrapper .v-image {
  width: 100%;
  max-width: 360px;
}

.dialog-content {
  padding: 42px 30px 30px;
}

.dialog-title {
  color: #172554;
  font-size: 27px;
  font-weight: 800;
  line-height: 1.4;
}

.dialog-description {
  margin-top: 15px;
  color: #64748b;
  font-size: 15px;
  line-height: 1.8;
}

.dialog-price {
  margin-top: 20px;
  color: #0891b2;
  font-size: 29px;
  font-weight: 800;
}

.stock-text {
  margin-top: 8px;
  color: #64748b;
  font-size: 14px;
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

.dialog-cart-button {
  height: 48px !important;
  border-radius: 10px;
  font-weight: 700;
  text-transform: none;
  letter-spacing: 0;
}

.add-button {
  background: #258653 !important;
  color: #ffffff !important;
}

.added-button {
  background: #0891b2 !important;
  color: #ffffff !important;
}

.dialog-cart-button.v-btn--disabled {
  background: #e5e7eb !important;
  color: #9ca3af !important;
}

/* Tablet */
@media (max-width: 960px) {
  .dialog-image-wrapper {
    min-height: 280px;
    padding: 18px;
  }

  .dialog-content {
    padding: 32px 24px;
  }
}

/* Mobile */
@media (max-width: 600px) {
  .details-dialog {
    border-radius: 14px;
  }

  .dialog-image-wrapper {
    min-height: 0;
    height: 240px;
    padding: 16px;
  }

  .dialog-image-wrapper .v-image {
    height: 210px !important;
    max-width: 260px;
  }

  .dialog-content {
    padding: 22px 20px 24px;
  }

  .dialog-title {
    font-size: 23px;
  }

  .dialog-description {
    font-size: 14px;
  }

  .dialog-price {
    font-size: 25px;
  }
}

/* Very small phones */
@media (max-width: 380px) {
  .dialog-image-wrapper {
    height: 200px;
    padding: 10px;
  }

  .dialog-image-wrapper .v-image {
    height: 180px !important;
    max-width: 220px;
  }

  .dialog-content {
    padding: 18px 16px;
  }

  .dialog-title {
    font-size: 21px;
  }
}
</style>
