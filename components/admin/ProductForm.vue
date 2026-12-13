<template>
  <v-card class="product-form pa-5">
    <h2 class="text-h6 mb-4">{{ product ? 'Edit product' : 'Add product' }}</h2>

    <v-alert v-if="errorMessage" type="error" text dense>{{ errorMessage }}</v-alert>

    <v-form ref="productForm" :disabled="loading" @submit.prevent="submitForm">
      <v-row dense>
        <v-col cols="12" sm="6">
          <BaseInput v-model="form.name" label="Name" :rules="[required]" required dense :disabled="loading" />
        </v-col>
        <v-col cols="12" sm="6">
          <BaseInput v-model="form.sku" label="SKU" :rules="[required]" required dense :disabled="loading" />
        </v-col>
        <v-col cols="12" sm="6">
          <BaseAutoComplete
            v-model="form.category" label="Category" :items="categoryOptions"
            :rules="[required]" required dense :disabled="loading"
          />
        </v-col>
        <v-col cols="12" sm="6">
          <BasePriceInput
            v-model="form.price" :label="`Price (${form.currency})`"
            :rules="[validPrice]" required dense :disabled="loading"
          />
        </v-col>
        <v-col cols="12" sm="6">
          <BaseInput
            v-model="form.stock" label="Stock" inputmode="numeric"
            :rules="[validStock]" required dense :disabled="loading"
          />
        </v-col>
        <v-col cols="12" sm="6">
          <BaseSelect
            v-model="form.status" label="Status" :items="statusOptions"
            :rules="[required]" required dense :disabled="loading"
          />
        </v-col>
      </v-row>
      <div class="form-actions">
        <v-btn text :disabled="loading" @click="$emit('cancel')">Cancel</v-btn>
        <v-btn depressed color="primary" type="submit" :loading="loading" :disabled="loading">
          {{ product ? 'Save changes' : 'Add product' }}
        </v-btn>
      </div>
    </v-form>
  </v-card>
</template>

<script>
import BaseInput from '@/components/Base/BaseInput.vue'
import BaseAutoComplete from '@/components/Base/BaseAutoComplete.vue'
import BasePriceInput from '@/components/Base/BasePriceInput.vue'
import BaseSelect from '@/components/Base/BaseSelect.vue'

const STATUSES = [
  { text: 'Active', value: 'active' },
  { text: 'Inactive', value: 'inactive' },
]

export default {
  name: 'ProductForm',
  components: { BaseInput, BaseAutoComplete, BasePriceInput, BaseSelect },
  props: {
    product: { type: Object, default: null },
    categories: { type: Array, default: () => [] },
    loading: { type: Boolean, default: false },
    errorMessage: { type: String, default: '' },
  },
  data() {
    const product = this.product || {}
    return {
      form: {
        name: product.name ?? '',
        sku: product.sku ?? '',
        category: product.category ?? null,
        price: product.price == null ? null : Number(product.price),
        currency: product.currency || 'USD',
        stock: product.stock == null ? '0' : String(product.stock),
        status: product.status || 'active',
      },
    }
  },
  computed: {
    categoryOptions() {
      const current = this.product?.category
      return current && !this.categories.some((item) => item.value === current)
        ? [...this.categories, { text: current, value: current }]
        : this.categories
    },
    statusOptions() {
      const current = this.product?.status
      return current && !STATUSES.some((item) => item.value === current)
        ? [...STATUSES, { text: current, value: current }]
        : STATUSES
    },
  },
  methods: {
    required(value) {
      return (value != null && String(value).trim() !== '') || 'Required field'
    },
    validPrice(value) {
      const raw = String(value ?? '').replace(/,/g, '')
      return (/^\d+(\.\d{0,2})?$/.test(raw) && Number.isFinite(Number(raw))) || 'Enter a valid price'
    },
    validStock(value) {
      const raw = String(value ?? '').trim()
      return (/^\d+$/.test(raw) && Number.isSafeInteger(Number(raw))) || 'Enter a non-negative integer'
    },
    submitForm() {
      if (this.loading || !this.$refs.productForm.validate()) return
      if (this.form.price == null || !Number.isFinite(this.form.price)) return

      this.$emit('submit', {
        ...this.form,
        name: this.form.name.trim(),
        sku: this.form.sku.trim(),
        stock: Number(this.form.stock),
      })
    },
  },
}
</script>

<style scoped>
.product-form { border-radius: 12px; }
.form-actions { display: flex; justify-content: flex-end; gap: 8px; padding-top: 12px; border-top: 1px solid #e2e8f0; }
</style>
