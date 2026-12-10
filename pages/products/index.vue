<template>
  <v-container class="py-10">
    <div class="mb-8">
      <h1 class="text-h4 font-weight-bold">Our Products</h1>

      <p class="grey--text mt-2">Discover our latest products and find what you need.</p>
    </div>

    <v-row class="mb-6">
      <v-col cols="12" md="4">
        <BaseInput
          id="product-search"
          v-model="search"
          label="Search products"
          placeholder="Enter product name..."
          prepend-inner-icon="mdi-magnify"
          dense
          clearable
          hide-details
        />
      </v-col>

      <v-col cols="12" md="4">
        <BaseSelect
          id="product-category"
          :value="selectedCategory"
          :items="categories"
          item-text="name"
          item-value="name"
          label="Category"
          placeholder="All categories"
          dense
          clearable
          hide-details
          @input="changeCategory"
        />
      </v-col>

      <v-col cols="12" md="4">
        <BaseSelect
          id="product-sort"
          :value="selectedSort"
          :items="sortOptions"
          label="Sort by"
          dense
          hide-details
          @input="changeSort"
        />
      </v-col>
    </v-row>

    <v-row v-if="products.length">
      <v-col v-for="product in products" :key="product.id" cols="12" sm="6" md="4" lg="3">
        <ProductCard :product="product" />
      </v-col>
    </v-row>

    <v-card v-else outlined class="pa-10 text-center">
      <v-icon size="60" color="grey lighten-1"> mdi-package-variant </v-icon>

      <h2 class="text-h6 mt-4">No products found</h2>

      <p class="grey--text mt-2">Try changing your search or filters.</p>
    </v-card>

    <v-pagination
      v-if="pagination.totalPages > 1"
      :value="pagination.page"
      :length="pagination.totalPages"
      class="mt-8"
      @input="changePage"
    />
  </v-container>
</template>

<script>
import { getProductPage } from '@/api/products'

const SEARCH_DELAY = 400
const PAGE_SIZE = 12

const SORT_OPTIONS = [
  {
    text: 'Default',
    value: 'default',
  },
  {
    text: 'Price: Low to High',
    value: 'price_asc',
    sort: 'price',
    order: 'asc',
  },
  {
    text: 'Price: High to Low',
    value: 'price_desc',
    sort: 'price',
    order: 'desc',
  },
  {
    text: 'Name: A to Z',
    value: 'name_asc',
    sort: 'name',
    order: 'asc',
  },
  {
    text: 'Name: Z to A',
    value: 'name_desc',
    sort: 'name',
    order: 'desc',
  },
  {
    text: 'Highest Rating',
    value: 'rating_desc',
    sort: 'rating',
    order: 'desc',
  },
]

export default {
  async asyncData({ $api, query, error, store }) {
    const requestedPage = Number(query.page)

    const page = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1

    const search = typeof query.q === 'string' ? query.q.trim() : ''

    const sortOption = SORT_OPTIONS.find((item) => {
      return item.sort === query.sort && item.order === query.order
    })

    const categories = store.state.lookups.categories

    const isValidCategory = categories.some((item) => item.name === query.category)

    const category = isValidCategory ? query.category : undefined

    try {
      const response = await getProductPage($api, {
        page,
        limit: PAGE_SIZE,
        q: search || undefined,
        sort: sortOption?.sort,
        order: sortOption?.order,
        category,
      })

      return {
        products: response.data,
        pagination: response.pagination,
        search,
      }
    } catch (err) {
      error({
        statusCode: 500,
        message: 'Failed to load products.',
      })
    }
  },

  data() {
    return {
      search: '',
      search_timer: null,
    }
  },

  computed: {
    categories() {
      return this.$store.state.lookups.categories
    },

    selectedCategory() {
      const category = this.$route.query.category

      const isValid = this.categories.some((item) => item.name === category)

      return isValid ? category : null
    },

    sortOptions() {
      return SORT_OPTIONS
    },

    selectedSort() {
      const { sort, order } = this.$route.query

      const option = SORT_OPTIONS.find((item) => {
        return item.sort === sort && item.order === order
      })

      return option ? option.value : 'default'
    },
  },

  watch: {
    search(value) {
      clearTimeout(this.search_timer)

      this.search_timer = setTimeout(() => {
        this.applySearch(value)
      }, SEARCH_DELAY)
    },
  },

  watchQuery: ['page', 'q', 'sort', 'order', 'category'],

  beforeDestroy() {
    clearTimeout(this.search_timer)
  },

  methods: {
    applySearch(value) {
      const search = (value || '').trim()
      const currentSearch = this.$route.query.q || ''

      if (search === currentSearch) return

      return this.$router.replace({
        query: {
          ...this.$route.query,
          page: '1',
          q: search || undefined,
        },
      })
    },

    changePage(page) {
      if (page === this.pagination.page) return

      return this.$router.push({
        query: {
          ...this.$route.query,
          page: String(page),
        },
      })
    },

    changeSort(value) {
      const option = SORT_OPTIONS.find((item) => item.value === value)

      if (!option) return
      if (value === this.selectedSort) return

      return this.$router.push({
        query: {
          ...this.$route.query,
          page: '1',
          sort: option.sort,
          order: option.order,
        },
      })
    },

    changeCategory(value) {
      const category = value || null

      const isValid = category === null || this.categories.some((item) => item.name === category)

      if (!isValid) return
      if (category === this.selectedCategory) return

      return this.$router.push({
        query: {
          ...this.$route.query,
          page: '1',
          category: category || undefined,
        },
      })
    },
  },
}
</script>
