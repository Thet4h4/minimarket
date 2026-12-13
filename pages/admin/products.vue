<template>
  <v-container fluid class="pa-6">
    <div class="d-flex align-center flex-wrap">
      <div>
        <h1 class="text-h5 font-weight-bold mb-2">Products</h1>
        <p class="grey--text text--darken-1 mb-0">Manage your products.</p>
      </div>
      <v-spacer />
      <v-btn color="primary" depressed :disabled="is_saving" @click="openForm()">
        <v-icon left small>mdi-plus</v-icon> Add product
      </v-btn>
    </div>
    <v-divider class="my-5" />
    <v-alert v-if="success_message" type="success" text dense role="status">
      {{ success_message }}
    </v-alert>

    <BaseTable
      ref="productsTable"
      url="/products"
      :headers="headers"
      :actions="actions"
      @view="handleView"
      @edit="openForm"
      @delete="openDelete"
    />

    <v-dialog v-model="form_open" max-width="620" :persistent="is_saving">
      <ProductForm
        v-if="form_open"
        :product="selected_product"
        :categories="categories"
        :loading="is_saving"
        :error-message="error_message"
        @submit="saveProduct"
        @cancel="form_open = false"
      />
    </v-dialog>

    <v-dialog v-model="delete_open" max-width="420" :persistent="is_saving">
      <v-card class="pa-5">
        <h2 class="text-h6 mb-3">Delete product?</h2>
        <p>
          Delete <strong>{{ selected_product && selected_product.name }}</strong
          >?
        </p>
        <v-alert v-if="error_message" type="error" text dense>{{ error_message }}</v-alert>
        <div class="d-flex justify-end">
          <v-btn text :disabled="is_saving" @click="delete_open = false">Cancel</v-btn>
          <v-btn
            color="error"
            depressed
            :loading="is_saving"
            :disabled="is_saving"
            @click="removeProduct"
          >
            Delete
          </v-btn>
        </div>
      </v-card>
    </v-dialog>
  </v-container>
</template>

<script>
import ProductForm from '@/components/admin/ProductForm.vue'
import { createProduct, updateProduct, deleteProduct } from '@/api/products'
import { CATEGORIES } from '@/constants/lookups'
import { isProductAvailable } from '@/utils/product'

const CATEGORY_OPTIONS = [...new Set([...CATEGORIES.map((item) => item.name), 'Audio'])].map(
  (name) => ({ text: name, value: name })
)

const HEADERS = [
  { text: 'ID', value: 'id' },
  { text: 'Created At', value: 'createdAt', format: 'jalali' },
  { text: 'Name', value: 'name', sortable: true, width: '180px', filter: { type: 'search' } },
  {
    text: 'Category',
    value: 'category',
    filter: { type: 'autocomplete', items: CATEGORY_OPTIONS, server: true },
  },
  { text: 'Price', value: 'price', format: 'currency', sortable: true },
  { text: 'Stock', value: 'stock' },
  { text: 'Rating', value: 'rating', sortable: true },
  {
    text: 'Status',
    value: 'availability',
    getValue: (item) => (isProductAvailable(item) ? 'available' : 'unavailable'),
    format: 'status',
    labels: { available: 'Available', unavailable: 'Unavailable' },
    colors: { available: 'success', unavailable: 'error' },
    filter: {
      type: 'toggle',
      items: [
        { text: 'All', value: null },
        { text: 'Available', value: 'available' },
        { text: 'Unavailable', value: 'unavailable' },
      ],
    },
  },
]

const ACTIONS = [
  { name: 'view', label: 'View product', icon: 'mdi-eye-outline' },
  { name: 'edit', label: 'Edit product', icon: 'mdi-pencil-outline', color: 'primary' },
  { name: 'delete', label: 'Delete product', icon: 'mdi-delete-outline', color: 'error' },
]

export default {
  components: { ProductForm },
  layout: 'admin',
  data() {
    return {
      form_open: false,
      delete_open: false,
      selected_product: null,
      is_saving: false,
      error_message: '',
      success_message: '',
    }
  },
  computed: {
    headers() {
      return HEADERS
    },
    actions() {
      return ACTIONS
    },
    categories() {
      return CATEGORY_OPTIONS
    },
  },
  methods: {
    handleView(item) {
      return this.$router.push(`/products/${item.id}`)
    },
    openForm(item = null) {
      if (this.is_saving) return
      this.selected_product = item
      this.error_message = ''
      this.success_message = ''
      this.form_open = true
    },
    openDelete(item) {
      if (this.is_saving) return
      this.selected_product = item
      this.error_message = ''
      this.success_message = ''
      this.delete_open = true
    },
    async saveProduct(payload) {
      if (this.is_saving) return
      this.is_saving = true
      this.error_message = ''
      try {
        const product = this.selected_product
        if (product) await updateProduct(this.$api, product.id, payload)
        else await createProduct(this.$api, payload)

        this.form_open = false
        this.success_message = `${
          product ? 'Update' : 'Create'
        } request succeeded. Demo API does not persist changes.`
        await this.$refs.productsTable.refresh()
      } catch (error) {
        this.error_message =
          error.response?.data?.message || error.message || 'Unable to save product.'
      } finally {
        this.is_saving = false
      }
    },
    async removeProduct() {
      if (this.is_saving || !this.selected_product) return
      this.is_saving = true
      this.error_message = ''
      try {
        await deleteProduct(this.$api, this.selected_product.id)
        this.delete_open = false
        this.success_message = 'Delete request succeeded. Demo API does not persist changes.'
        await this.$refs.productsTable.refresh()
      } catch (error) {
        this.error_message =
          error.response?.data?.message || error.message || 'Unable to delete product.'
      } finally {
        this.is_saving = false
      }
    },
  },
}
</script>
