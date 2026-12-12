<template>
  <v-container fluid class="pa-6">
    <h1 class="text-h5 font-weight-bold mb-2">Products</h1>

    <p class="grey--text text--darken-1">Manage your products.</p>

    <v-divider class="my-5" />

    <BaseTable ref="productsTable" url="/products" :headers="headers" :page-size="10">
      <template #[`item.price`]="{ item }">
        {{ formatPrice(item.price, item.currency) }}
      </template>

      <template #[`item.status`]="{ item }">
        <v-chip small outlined :color="item.status === 'active' ? 'success' : 'error'">
          {{ item.status }}
        </v-chip>
      </template>

      <template #[`item.actions`]="{ item }">
        <v-btn icon small :to="`/products/${item.id}`" aria-label="View product">
          <v-icon small>mdi-eye-outline</v-icon>
        </v-btn>
      </template>
    </BaseTable>
  </v-container>
</template>

<script>
const HEADERS = [
  { text: 'ID', value: 'id', sortable: false },
  { text: 'Name', value: 'name' },
  { text: 'Category', value: 'category', sortable: false },
  { text: 'Price', value: 'price' },
  { text: 'Stock', value: 'stock', sortable: false },
  { text: 'Rating', value: 'rating' },
  { text: 'Status', value: 'status', sortable: false },
  { text: 'Actions', value: 'actions', sortable: false },
]

export default {
  layout: 'admin',

  computed: {
    headers() {
      return HEADERS
    },
  },

  methods: {
    formatPrice(price, currency = 'USD') {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency,
      }).format(price)
    },
  },
}
</script>
