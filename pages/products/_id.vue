<template>
  <v-container class="product-details-page py-10">
    <v-btn text color="primary" to="/products" class="mb-6">
      <v-icon left small>mdi-arrow-left</v-icon>
      Back to products
    </v-btn>

    <!-- Loading -->
    <div v-if="loading" class="text-center py-16">
      <v-progress-circular indeterminate color="primary" size="40" />
    </div>

    <!-- Error -->
    <v-alert v-else-if="error_message" type="error" outlined>
      {{ error_message }}

      <v-btn text small @click="loadProduct"> Retry </v-btn>
    </v-alert>

    <!-- Product Details -->
    <div v-else-if="product">
      <v-card flat outlined class="detail-card">
        <v-row no-gutters>
          <!-- Product Image -->
          <v-col cols="12" md="6">
            <div class="detail-media">
              <ProductImage :src="imageSrc" :alt="product.name" :aspect-ratio="1" />
            </div>
          </v-col>

          <!-- Product Information -->
          <v-col cols="12" md="6">
            <div class="detail-content">
              <div class="product-code">PRODUCT #{{ product.code }}</div>

              <h1 class="product-name" dir="auto">
                {{ product.name }}
              </h1>

              <div class="product-meta">
                <v-chip
                  v-for="category in categories"
                  :key="category.id"
                  small
                  outlined
                  color="primary"
                >
                  {{ category.title }}
                </v-chip>

                <span>{{ saleType }}</span>
              </div>

              <v-divider class="my-6" />

              <!-- Variations -->
              <v-select
                v-if="variations.length"
                v-model="selected_variation_id"
                :items="variationOptions"
                item-text="text"
                item-value="value"
                label="Product variation"
                outlined
                dense
                hide-details
              />

              <!-- Price -->
              <div class="price-section mt-6">
                <span class="price-label"> Price </span>

                <span v-if="hasDiscount" class="original-price">
                  {{ originalPrice }}
                </span>

                <span class="product-price">
                  {{ formattedPrice }}
                </span>
              </div>

              <v-divider class="my-6" />

              <!-- Metadata -->
              <div class="information-row">
                <span>Product code</span>
                <strong>{{ product.code }}</strong>
              </div>

              <div class="information-row">
                <span>Status</span>

                <v-chip small outlined :color="product.status === 'active' ? 'success' : 'grey'">
                  {{ product.status }}
                </v-chip>
              </div>

              <div class="information-row">
                <span>Views</span>

                <strong>
                  <v-icon small>mdi-eye-outline</v-icon>
                  {{ product.visit_count }}
                </strong>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-card>

      <!-- Description -->
      <v-card v-if="descriptionText" flat outlined class="information-card mt-6">
        <h2 class="section-title">Description</h2>

        <p class="product-description" dir="auto">
          {{ descriptionText }}
        </p>
      </v-card>

      <!-- Specifications -->
      <v-card v-if="specifications.length" flat outlined class="information-card mt-6">
        <h2 class="section-title">Specifications</h2>

        <div v-for="(item, index) in specifications" :key="index" class="information-row">
          <span>{{ item.label }}</span>
          <strong>{{ item.value }}</strong>
        </div>
      </v-card>
    </div>
  </v-container>
</template>

<script>
import ProductImage from '@/components/product/ProductImage.vue'
import { getProductById } from '@/api/products'

import { formatProductPrice, getProductSaleType, resolveProductImage } from '@/utils/product'

export default {
  name: 'ProductDetailsPage',

  components: {
    ProductImage,
  },

  data() {
    return {
      product: null,
      loading: true,
      error_message: '',
      selected_variation_id: null,
      request_id: 0,
    }
  },

  head() {
    return {
      title: this.product ? `${this.product.name} | MiniMarket` : 'Product Details | MiniMarket',
    }
  },

  computed: {
    imageSrc() {
      return resolveProductImage(this.product?.main_picture_path, this.$config.imageBaseURL)
    },

    categories() {
      return this.product?.categories || []
    },

    saleType() {
      return this.product ? getProductSaleType(this.product) : ''
    },

    variations() {
      const retail = this.product?.has_single_sell
        ? this.product.single_sell_variation_combinations
        : []

      const wholesale = this.product?.has_whole_sell
        ? this.product.wholeSellVariationCombinations
        : []

      return [...(retail || []), ...(wholesale || [])]
    },

    variationOptions() {
      return this.variations.map((item) => {
        const values = [
          item.variation1_info?.value,
          item.variation2_info?.value,
          item.variation3_info?.value,
        ].filter(Boolean)

        const label = values.join(' / ') || 'Default'

        const type = item.type === 'whole_sell' ? 'Wholesale' : 'Retail'

        return {
          text: `${label} — ${type}`,
          value: item.id,
        }
      })
    },

    selectedVariation() {
      return this.variations.find((item) => item.id === this.selected_variation_id)
    },

    hasDiscount() {
      const price = this.selectedVariation?.price
      const discounted = this.selectedVariation?.discounted_price

      return (
        price != null &&
        discounted != null &&
        Number.isFinite(Number(price)) &&
        Number.isFinite(Number(discounted)) &&
        Number(discounted) < Number(price)
      )
    },

    finalPrice() {
      if (!this.selectedVariation) return null

      return this.hasDiscount
        ? this.selectedVariation.discounted_price
        : this.selectedVariation.price
    },

    formattedPrice() {
      return formatProductPrice(this.finalPrice)
    },

    originalPrice() {
      return formatProductPrice(this.selectedVariation?.price)
    },

    descriptionText() {
      const html = this.product?.description?.description

      if (typeof html !== 'string') return ''

      // Convert HTML description to plain text.
      return html
        .replace(/<\/p>/gi, '\n\n')
        .replace(/<br\s*\/?>/gi, '\n')
        .replace(/<[^>]*>/g, '')
        .replace(/&nbsp;/g, ' ')
        .trim()
    },

    specifications() {
      const raw = this.product?.description?.specefics_table

      if (!raw) return []

      try {
        const items = typeof raw === 'string' ? JSON.parse(raw) : raw

        if (!Array.isArray(items)) return []

        return items
          .filter((item) => item && typeof item === 'object' && !Array.isArray(item))
          .flatMap((item) =>
            Object.entries(item).map(([label, value]) => ({
              label,
              value,
            }))
          )
      } catch {
        return []
      }
    },
  },

  watch: {
    '$route.params.id'() {
      this.loadProduct()
    },
  },

  mounted() {
    this.loadProduct()
  },

  beforeDestroy() {
    this.request_id++
  },

  methods: {
    async loadProduct() {
      const requestId = ++this.request_id

      this.loading = true
      this.error_message = ''
      this.product = null
      this.selected_variation_id = null

      try {
        const id = this.$route.params.id

        if (typeof id !== 'string' || !id.trim()) {
          throw new Error('Invalid product ID.')
        }

        const product = await getProductById(this.$api, id)

        if (requestId !== this.request_id) return

        this.product = product

        const defaultVariation =
          this.variations.find((item) => Number(item.is_default) === 1) || this.variations[0]

        this.selected_variation_id = defaultVariation?.id || null
      } catch (error) {
        if (requestId !== this.request_id) return

        this.error_message =
          error.response?.data?.message || error.message || 'Failed to load product details.'
      } finally {
        if (requestId === this.request_id) {
          this.loading = false
        }
      }
    },
  },
}
</script>

<style scoped>
.product-details-page {
  max-width: 1200px;
}

.detail-card {
  overflow: hidden;
  border-radius: 20px;
  border-color: #e3e7e1;
}

.detail-media {
  padding: 24px;
}

.detail-content {
  padding: 32px;
}

.product-code {
  margin-bottom: 12px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 2px;
  color: #78877d;
}

.product-name {
  font-size: clamp(24px, 3vw, 36px);
  font-weight: 700;
  line-height: 1.6;
  color: #273c32;
}

.product-meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 16px;
  font-size: 13px;
  color: #78877d;
}

.price-section {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.price-label {
  font-size: 13px;
  color: #898989;
}

.original-price {
  font-size: 16px;
  color: #999;
  text-decoration: line-through;
}

.product-price {
  font-size: 34px;
  font-weight: 700;
  color: #273c32;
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
  border-bottom: 1px solid #edf0ed;
}

.information-row span {
  color: #78877d;
}

.information-row strong {
  color: #273c32;
}

.information-card {
  padding: 28px;
  border-radius: 16px;
  border-color: #e3e7e1;
}

.section-title {
  margin-bottom: 20px;
  font-size: 20px;
  font-weight: 700;
  color: #273c32;
}

.product-description {
  margin: 0;
  white-space: pre-line;
  line-height: 2.2;
  font-size: 15px;
  color: #64748b;
  overflow-wrap: anywhere;
}

@media (max-width: 959px) {
  .detail-media {
    padding: 16px;
  }

  .detail-content,
  .information-card {
    padding: 20px;
  }
}
</style>
