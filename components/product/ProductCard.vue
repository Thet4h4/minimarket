<template>
  <v-card outlined flat class="product-card">
    <nuxt-link :to="productRoute" class="product-media">
      <ProductImage :src="imageSrc" :alt="product.name" :aspect-ratio="4 / 3" />
    </nuxt-link>

    <div class="product-content">
      <div class="product-meta">
        <span>{{ saleType }}</span>

        <span v-if="product.code != null"> #{{ product.code }} </span>
      </div>

      <h3 class="product-name" dir="auto">
        {{ product.name }}
      </h3>

      <v-spacer />

      <v-divider class="my-4" />

      <div class="price-section">
        <span class="price-label">Price</span>

        <div class="original-price">
          <span v-if="hasDiscount">
            {{ originalPrice }}
          </span>
        </div>

        <span class="product-price">
          {{ formattedPrice }}
        </span>
      </div>

      <v-btn block depressed dark color="#273c32" class="view-button mt-4" :to="productRoute">
        View product

        <v-icon right small> mdi-arrow-right </v-icon>
      </v-btn>
    </div>
  </v-card>
</template>

<script>
import ProductImage from './ProductImage.vue'

import {
  hasProductDiscount,
  getProductPrice,
  formatProductPrice,
  getProductSaleType,
  resolveProductImage,
} from '@/utils/product'

export default {
  name: 'ProductCard',

  components: {
    ProductImage,
  },

  props: {
    product: {
      type: Object,
      required: true,
    },
  },

  computed: {
    imageSrc() {
      return resolveProductImage(this.product.main_picture_path, this.$config.imageBaseURL)
    },

    hasDiscount() {
      return hasProductDiscount(this.product)
    },

    formattedPrice() {
      return formatProductPrice(getProductPrice(this.product))
    },

    originalPrice() {
      return formatProductPrice(this.product.base_price)
    },

    saleType() {
      return getProductSaleType(this.product)
    },

    productRoute() {
      return `/products/${this.product.id}`
    },
  },
}
</script>

<style scoped>
.product-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;

  border-radius: 16px;
  border-color: #e3e7e1;

  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.product-card:hover {
  border-color: #9baa9d;
  box-shadow: 0 6px 24px rgba(39, 60, 50, 0.06);
}

.product-media {
  display: block;
  padding: 8px;
}

.product-content {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 16px;
}

.product-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;

  margin-bottom: 12px;

  font-size: 11px;
  font-weight: 500;
  color: #78877d;
}

.product-name {
  font-size: 17px;
  font-weight: 600;
  line-height: 1.6;
  color: #273c32;

  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;

  overflow: hidden;
}

.price-section {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.price-label {
  font-size: 12px;
  color: #898989;
}

.original-price {
  min-height: 20px;
  font-size: 13px;
  color: #999;
  text-decoration: line-through;
}

.product-price {
  font-size: 22px;
  font-weight: 700;
  color: #273c32;
}

.view-button {
  border-radius: 8px;
  font-weight: 600;
  text-transform: none;
  letter-spacing: normal;
}
</style>
