<template>
  <v-card class="product-card" height="100%" flat>
    <div class="product-image-wrapper" @click="openDetails">
      <ProductImage :src="product.thumbnail" :alt="product.title" height="175" />
    </div>

    <v-card-text class="px-4 pt-4 pb-2">
      <div class="d-flex align-center justify-space-between mb-3">
        <v-chip x-small class="category-chip">
          {{ product.category }}
        </v-chip>

        <v-chip small :color="isAvailable ? 'success' : 'error'" outlined>
          {{ isAvailable ? 'In Stock' : 'Unavailable' }}
        </v-chip>
      </div>

      <h3 class="product-title">
        {{ product.title }}
      </h3>

      <div class="product-price">${{ Number(product.price).toFixed(2) }}</div>
    </v-card-text>

    <v-card-actions class="px-4 pb-2">
      <v-btn
        block
        depressed
        class="cart-button"
        :class="isInCart ? 'added-button' : 'add-button'"
        :disabled="!isAvailable"
        @click="addToCart"
      >
        <v-icon left>
          {{ isInCart ? 'mdi-check-circle' : 'mdi-cart-plus' }}
        </v-icon>

        {{ isInCart ? `Added to Cart (${cartQuantity})` : 'Add to Cart' }}
      </v-btn>
    </v-card-actions>

    <v-card-actions class="px-4 pb-4 pt-0">
      <v-btn block text class="details-button" @click="openDetails">
        View Details
        <v-icon right small>mdi-arrow-right</v-icon>
      </v-btn>
    </v-card-actions>

    <ProductDetailsDialog v-model="detailsOpen" :product="product" />
  </v-card>
</template>

<script>
import ProductDetailsDialog from './ProductDetailsDialog.vue'
import { isProductAvailable } from '@/utils/product'
export default {
  components: {
    ProductDetailsDialog,
  },

  props: {
    product: {
      type: Object,
      required: true,
    },
  },

  data() {
    return {
      detailsOpen: false,
    }
  },

  computed: {
    isAvailable() {
      return isProductAvailable(this.product)
    },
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

  methods: {
    openDetails() {
      this.detailsOpen = true
    },

    addToCart() {
      this.$store.dispatch('addToCart', this.product)
    },
  },
}
</script>

<style scoped>
.product-card {
  border: 1px solid #edf0f4;
  border-radius: 14px;
  overflow: hidden;
  background: #ffffff;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
  container-type: inline-size;
}
@container (max-width: 280px) {
  .product-title {
    font-size: 0.9rem;
    min-height: auto;
  }

  .product-price {
    font-size: 1rem;
  }

  .cart-button {
    font-size: 0.75rem;
  }
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 10px 24px rgba(23, 37, 84, 0.08);
}

.product-image-wrapper {
  padding: 0;
  background: #ffffff;
  cursor: pointer;
}

.product-image {
  background: transparent;
}

.product-title {
  min-height: 42px;
  color: #172554;
  font-size: 15px;
  font-weight: 700;
  line-height: 1.5;
}

.product-price {
  margin-top: 8px;
  color: #0891b2;
  font-size: 19px;
  font-weight: 800;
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

.cart-button {
  height: 40px !important;
  border-radius: 9px;
  font-weight: 700;
  text-transform: none;
  letter-spacing: 0;
  transition: background 0.2s ease;
}

.add-button {
  background: #258653 !important;
  color: #ffffff !important;
}

.add-button:hover {
  background: #1d7044 !important;
}

.added-button {
  background: #0891b2 !important;
  color: #ffffff !important;
}

.added-button:hover {
  background: #0e7490 !important;
}

.cart-button.v-btn--disabled {
  background: #e5e7eb !important;
  color: #9ca3af !important;
}

.details-button {
  color: #0891b2 !important;
  font-weight: 700;
  text-transform: none;
  letter-spacing: 0;
}
</style>
