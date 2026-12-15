<template>
  <v-container fluid class="pa-6">
    <div class="d-flex align-center flex-wrap">
      <div>
        <h1 class="text-h5 font-weight-bold mb-2">Products</h1>
        <p class="grey--text text--darken-1 mb-0">Manage your products.</p>
      </div>

      <v-divider class="my-5" />
    </div>

    <v-divider class="my-5" />

    <v-alert v-if="success_message" type="success" text dense>
      {{ success_message }}
    </v-alert>

    <v-alert v-if="error_message && !form_open && !delete_open" type="error" text dense>
      {{ error_message }}
    </v-alert>

    <BaseTable
      ref="productsTable"
      url="/product"
      method="POST"
      :headers="headers"
      :actions="actions"
      :create-action="createAction"
      :request-mapper="requestMapper"
      :response-mapper="responseMapper"
      :page-size="20"
      :page-size-selectable="false"
      :searchable="false"
    />

    <ProductDetailsDialog v-model="details_open" :product="selected_product" />

    <v-dialog v-model="form_open" max-width="620" :persistent="is_saving">
      <ProductForm
        v-if="form_open"
        :product="selected_product"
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

        <v-alert v-if="error_message" type="error" text dense>
          {{ error_message }}
        </v-alert>

        <div class="d-flex justify-end">
          <v-btn text :disabled="is_saving" @click="delete_open = false"> Cancel </v-btn>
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
import ProductDetailsDialog from '@/components/product/ProductDetailsDialog.vue'
import { getProductById, createProduct, updateProduct, deleteProduct } from '@/api/products'
import { formatProductPrice } from '@/utils/product'

const HEADERS = [
  {
    text: 'Code',
    value: 'code',
    filter: { type: 'text', placeholder: 'Code' },
  },
  {
    text: 'Name',
    value: 'name',
    width: '180px',
    filter: { type: 'text', placeholder: 'Search...' },
  },
  {
    text: 'Price',
    value: 'base_price',
    format: formatProductPrice,
    filter: { type: 'number', placeholder: 'Price' },
  },
  {
    text: 'Discounted Price',
    value: 'discounted_base_price',
    format: formatProductPrice,
    filter: { type: 'number', placeholder: 'Price' },
  },
  {
    text: 'Status',
    value: 'status',
    format: 'status',
    labels: {
      active: 'Active',
      hidden: 'Hidden',
      draft: 'Draft',
      unavailable: 'Unavailable',
    },
    colors: { active: 'success', unavailable: 'error' },
    filter: {
      type: 'select',
      placeholder: 'All',
      items: [
        { text: 'All', value: '' },
        { text: 'Active', value: 'active' },
        { text: 'Hidden', value: 'hidden' },
        { text: 'Draft', value: 'draft' },
        { text: 'Unavailable', value: 'unavailable' },
      ],
    },
  },
  {
    text: 'Created At',
    value: 'created_at',
    format: 'jalali',
    filter: { type: 'date', placeholder: '1405/01/01' },
  },
]

export default {
  layout: 'admin',
  components: { ProductForm, ProductDetailsDialog },
  data() {
    return {
      details_open: false,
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
      return [
        { name: 'view', handler: this.handleView, disabled: this.is_saving },
        { name: 'edit', handler: this.openForm, disabled: this.is_saving },
        { name: 'delete', handler: this.openDelete, disabled: this.is_saving },
      ]
    },
    createAction() {
      return {
        label: 'Add product',
        handler: () => this.openForm(),
        disabled: this.is_saving,
      }
    },
  },
  methods: {
    requestMapper(params) {
      return {
        params: { page: params.page },
        data: { sortBy: 'sort', orderBy: 'ASC' },
      }
    },
    responseMapper(response) {
      const model = response.data.model

      return {
        items: model.data,
        total: model.total,
        pageSize: model.per_page,
      }
    },
    handleView(item) {
      this.selected_product = item
      this.details_open = true
    },
    async openForm(item = null) {
      if (this.is_saving) return

      this.error_message = ''
      this.success_message = ''
      this.selected_product = null

      if (!item) {
        this.form_open = true
        return
      }

      this.is_saving = true

      try {
        this.selected_product = await getProductById(this.$api, item.id)
        this.form_open = true
      } catch (error) {
        this.error_message =
          error.response?.data?.message || error.message || 'Unable to load product.'
      } finally {
        this.is_saving = false
      }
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

        if (product) {
          // Preserve existing product metadata.
          await updateProduct(this.$api, product.id, {
            mixturable: product.mixturable,
            tracking_code: product.tracking_code,
            categories: product.categories?.map((item) => item.id),
            keywords: product.keywords?.map((item) => item.value),
            description: product.description?.description,
            seo_description: product.description?.seo_description,
            specefics_table: product.description?.specefics_table,
            additional_description: product.description?.additional_description,
            excerpt_description: product.description?.excerpt_description,
            ...payload,
          })
        } else {
          await createProduct(this.$api, {
            mixturable: 0,
            ...payload,
          })
        }

        this.form_open = false
        this.success_message = product
          ? 'Product updated successfully.'
          : 'Product created successfully.'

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
        this.success_message = 'Product deleted successfully.'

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
