<template>
  <v-container fluid class="pa-6">
    <div class="d-flex align-center flex-wrap">
      <div>
        <h1 class="text-h5 font-weight-bold mb-2">Products</h1>
        <p class="grey--text text--darken-1 mb-0">Manage your products.</p>
      </div>
      <v-spacer />
      <v-btn color="primary" depressed disabled>
        <v-icon left small>mdi-plus</v-icon> Add product
      </v-btn>
    </div>

    <v-divider class="my-5" />

    <BaseTable
      ref="productsTable"
      url="/product"
      method="POST"
      :headers="headers"
      :actions="actions"
      :request-mapper="requestMapper"
      :response-mapper="responseMapper"
      :page-size="20"
      :page-size-selectable="false"
      :searchable="false"
    />
    <ProductDetailsDialog v-model="details_open" :product="selected_product" />
  </v-container>
</template>

<script>
import { formatProductPrice } from '@/utils/product'
import ProductDetailsDialog from '@/components/product/ProductDetailsDialog.vue'
const HEADERS = [
  { text: 'Code', value: 'code' },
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
  },
  {
    text: 'Discounted Price',
    value: 'discounted_base_price',
    format: formatProductPrice,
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
  },
  { text: 'Created At', value: 'created_at', format: 'jalali' },
]

export default {
  layout: 'admin',
  components: { ProductDetailsDialog },
  data() {
    return {
      details_open: false,
      selected_product: null,
    }
  },
  computed: {
    headers() {
      return HEADERS
    },
    actions() {
      return [
        { name: 'view', handler: this.handleView },
        { name: 'edit', disabled: true },
        { name: 'delete', disabled: true },
      ]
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
  },
}
</script>
