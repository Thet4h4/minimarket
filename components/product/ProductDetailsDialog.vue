<template>
  <v-dialog :value="value" max-width="500" @input="$emit('input', $event)">
    <v-card v-if="product" class="pa-5">
      <div class="d-flex align-center mb-5">
        <h2 class="text-h6">Product Details</h2>
        <v-spacer />
        <v-btn icon small @click="$emit('input', false)">
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </div>

      <ProductImage :src="imageSrc" :alt="product.name" height="160" />

      <h3 class="text-h6 my-4">{{ product.name }}</h3>

      <div v-for="field in fields" :key="field.label" class="detail-row">
        <span>{{ field.label }}</span>
        <strong>{{ field.value }}</strong>
      </div>

      <v-divider class="my-4" />

      <div class="d-flex justify-end">
        <v-btn text @click="$emit('input', false)">Close</v-btn>
        <v-btn color="primary" depressed :to="`/products/${product.id}`"> Full details </v-btn>
      </div>
    </v-card>
  </v-dialog>
</template>

<script>
import ProductImage from './ProductImage.vue'
import { formatProductPrice, getProductSaleType, resolveProductImage } from '@/utils/product'

export default {
  name: 'ProductDetailsDialog',
  components: { ProductImage },
  props: {
    value: { type: Boolean, default: false },
    product: { type: Object, default: null },
  },
  computed: {
    imageSrc() {
      return resolveProductImage(this.product?.main_picture_path, this.$config.imageBaseURL)
    },
    fields() {
      const product = this.product
      if (!product) return []

      return [
        { label: 'Code', value: product.code },
        { label: 'Price', value: formatProductPrice(product.base_price) },
        {
          label: 'Discounted Price',
          value:
            product.discounted_base_price == null
              ? '-'
              : formatProductPrice(product.discounted_base_price),
        },
        { label: 'Sale Type', value: getProductSaleType(product) },
        { label: 'Status', value: product.status },
      ]
    },
  },
}
</script>

<style scoped>
.detail-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 10px 0;
  border-bottom: 1px solid #edf2ef;
  font-size: 13px;
}

.detail-row span {
  color: #64748b;
}

.detail-row strong {
  color: #334155;
  font-weight: 600;
}
</style>
