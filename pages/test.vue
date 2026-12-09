<template>
  <v-container class="py-10">
    <div class="mb-8">
      <h1 class="text-h4 font-weight-bold">Component Playground</h1>

      <p class="grey--text mt-2">Test and inspect reusable base components.</p>
    </div>

    <v-row>
      <v-col cols="12" md="6">
        <v-card outlined class="pa-6" height="100%">
          <h2 class="text-h6 mb-6">BaseInput</h2>

          <BaseInput
            id="test-input"
            v-model="username"
            label="Username"
            placeholder="Enter username"
            prepend-inner-icon="mdi-account-outline"
            clearable
            required
          />

          <div class="model-inspector">
            <pre>Value: {{ JSON.stringify(username) }}</pre>
            <pre>Type: {{ typeof username }}</pre>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card outlined class="pa-6" height="100%">
          <h2 class="text-h6 mb-6">BaseSelect</h2>

          <BaseSelect
            id="test-select"
            v-model="selected_category"
            label="Category"
            placeholder="Select a category"
            :items="categories"
            item-text="name"
            item-value="id"
            prepend-inner-icon="mdi-shape-outline"
            clearable
          />

          <div class="model-inspector">
            <pre>Value: {{ JSON.stringify(selected_category) }}</pre>
            <pre>Type: {{ typeof selected_category }}</pre>
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card outlined class="pa-6" height="100%">
          <h2 class="text-h6 mb-6">BaseAutoComplete</h2>

          <BaseAutoComplete
            id="test-autocomplete"
            v-model="selected_categories"
            label="Categories"
            placeholder="Search categories"
            :items="categories"
            item-text="name"
            item-value="id"
            prepend-inner-icon="mdi-magnify"
            multiple
            chips
            deletable-chips
            clearable
          />

          <div class="model-inspector">
            <pre>Value: {{ JSON.stringify(selected_categories) }}</pre>
            <pre>
Type: {{ Array.isArray(selected_categories) ? 'Array' : typeof selected_categories }}</pre
            >
          </div>
        </v-card>
      </v-col>

      <v-col cols="12" md="6">
        <v-card outlined class="pa-6" height="100%">
          <h2 class="text-h6 mb-6">BasePriceInput</h2>

          <BasePriceInput
            id="test-price"
            v-model="price"
            label="Price"
            placeholder="Enter price"
            prepend-inner-icon="mdi-currency-usd"
            clearable
          />

          <div class="model-inspector">
            <pre>Value: {{ JSON.stringify(price) }}</pre>
            <pre>Type: {{ price === null ? 'null' : typeof price }}</pre>
          </div>

          <v-btn outlined small color="primary" class="mt-4" @click="price = 125000.99">
            Set Price
          </v-btn>
        </v-card>
      </v-col>
    </v-row>

    <div class="d-flex justify-end mt-6">
      <v-btn outlined color="error" @click="resetFields">
        <v-icon left>mdi-refresh</v-icon>
        Reset All
      </v-btn>
    </div>

    <v-card outlined class="pa-6 mt-6">
      <h2 class="text-h6 mb-4">Form State</h2>

      <div class="model-inspector">
        <pre>{{ JSON.stringify(formState, null, 2) }}</pre>
      </div>
    </v-card>
  </v-container>
</template>

<script>
export default {
  name: 'ComponentPlayground',

  data() {
    return {
      username: '',
      selected_category: null,
      selected_categories: [],
      price: null,
    }
  },

  computed: {
    categories() {
      return this.$store.state.lookups.categories
    },

    formState() {
      return {
        username: this.username,
        selected_category: this.selected_category,
        selected_categories: this.selected_categories,
        price: this.price,
      }
    },
  },

  methods: {
    resetFields() {
      this.username = ''
      this.selected_category = null
      this.selected_categories = []
      this.price = null
    },
  },
  async mounted() {
    try {
      const response = await this.$api.get('/products', {
        params: {
          page: 1,
          limit: 10,
        },
      })

      console.log('Status:', response.status)
      console.log('Products:', response.data.data)
      console.log('Pagination:', response.data.pagination)
      console.log('Metadata:', response.data.meta)
    } catch (error) {
      console.error('API request failed:', error.message)
    }
  },
}
</script>

<style scoped>
.model-inspector {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 12px;
}

.model-inspector pre {
  font-size: 13px;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  line-height: 1.8;
}
</style>
