<template>
  <v-card class="product-form pa-5">
    <h2 class="text-h6 mb-4">{{ product ? 'Edit product' : 'Add product' }}</h2>

    <v-alert v-if="errorMessage" type="error" text dense>
      {{ errorMessage }}
    </v-alert>

    <v-form ref="productForm" :disabled="loading" @submit.prevent="submitForm">
      <v-row dense>
        <v-col cols="12" sm="6">
          <BaseInput
            v-model="form.name"
            label="Name"
            :rules="[required]"
            required
            dense
            :disabled="loading"
          />
        </v-col>
        <v-col cols="12" sm="6">
          <BaseInput
            v-model="form.slug"
            label="Slug"
            :rules="[required]"
            required
            dense
            :disabled="loading"
          />
        </v-col>
        <v-col cols="12" sm="6">
          <BaseInput
            v-model="form.code"
            label="Code"
            :rules="[required]"
            required
            dense
            :disabled="loading"
          />
        </v-col>
        <v-col cols="12" sm="6">
          <BaseSelect
            v-model="form.status"
            label="Status"
            :items="statusOptions"
            :rules="[required]"
            required
            dense
            :disabled="loading"
          />
        </v-col>
        <v-col cols="12">
          <BaseInput
            v-model="form.main_picture_path"
            label="Image path"
            :rules="[required]"
            required
            dense
            :disabled="loading"
          />
        </v-col>
        <v-col cols="12" sm="6">
          <BaseInput
            v-model="form.sort"
            label="Sort"
            inputmode="numeric"
            :rules="[validSort]"
            required
            dense
            :disabled="loading"
          />
        </v-col>
        <v-col cols="12" sm="6">
          <BaseInput
            v-model="form.base_whole_sell_unit"
            label="Wholesale unit"
            dense
            :disabled="loading || !form.has_whole_sell"
          />
        </v-col>
        <v-col cols="12" sm="6">
          <v-checkbox
            v-model="form.has_single_sell"
            label="Retail"
            dense
            hide-details
            :disabled="loading"
          />
        </v-col>
        <v-col cols="12" sm="6">
          <v-checkbox
            v-model="form.has_whole_sell"
            label="Wholesale"
            dense
            hide-details
            :disabled="loading"
          />
        </v-col>
      </v-row>

      <div class="form-actions">
        <v-btn text :disabled="loading" @click="$emit('cancel')"> Cancel </v-btn>
        <v-btn depressed color="primary" type="submit" :loading="loading" :disabled="loading">
          {{ product ? 'Save changes' : 'Add product' }}
        </v-btn>
      </div>
    </v-form>
  </v-card>
</template>

<script>
import BaseInput from '@/components/Base/BaseInput.vue'
import BaseSelect from '@/components/Base/BaseSelect.vue'

const STATUSES = [
  { text: 'Active', value: 'active' },
  { text: 'Hidden', value: 'hidden' },
  { text: 'Draft', value: 'draft' },
  { text: 'Unavailable', value: 'unavailable' },
]

export default {
  name: 'ProductForm',
  components: { BaseInput, BaseSelect },
  props: {
    product: { type: Object, default: null },
    loading: { type: Boolean, default: false },
    errorMessage: { type: String, default: '' },
  },
  data() {
    const product = this.product || {}

    return {
      form: {
        name: product.name ?? '',
        slug: product.slug ?? '',
        code: product.code ?? '',
        status: product.status || 'draft',
        main_picture_path: product.main_picture_path ?? '',
        sort: String(product.sort ?? 1),
        has_single_sell: Number(product.has_single_sell ?? 1) === 1,
        has_whole_sell: Number(product.has_whole_sell ?? 0) === 1,
        base_whole_sell_unit: product.base_whole_sell_unit ?? '',
      },
    }
  },
  computed: {
    statusOptions() {
      return STATUSES
    },
  },
  methods: {
    required(value) {
      return (value != null && String(value).trim() !== '') || 'Required field'
    },
    validSort(value) {
      const raw = String(value ?? '').trim()

      return (
        (/^\d+$/.test(raw) && Number.isSafeInteger(Number(raw))) || 'Enter a non-negative integer'
      )
    },
    submitForm() {
      if (this.loading || !this.$refs.productForm.validate()) return

      this.$emit('submit', {
        ...this.form,
        name: this.form.name.trim(),
        slug: this.form.slug.trim(),
        code: String(this.form.code).trim(),
        main_picture_path: this.form.main_picture_path.trim(),
        base_whole_sell_unit: this.form.base_whole_sell_unit.trim(),
        sort: Number(this.form.sort),
        has_single_sell: Number(this.form.has_single_sell),
        has_whole_sell: Number(this.form.has_whole_sell),
      })
    },
  },
}
</script>

<style scoped>
.product-form {
  border-radius: 12px;
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding-top: 12px;
  margin-top: 16px;
  border-top: 1px solid #e2e8f0;
}
</style>
