<template>
  <v-card outlined class="base-table">
    <!-- Toolbar -->
    <div v-if="searchable || isRemote || $scopedSlots.toolbar" class="table-toolbar pa-4">
      <BaseInput
        v-if="searchable"
        v-model="search"
        placeholder="Search..."
        prepend-inner-icon="mdi-magnify"
        dense
        clearable
        hide-details
        class="table-search"
      />

      <v-spacer />

      <slot name="toolbar" />

      <v-btn
        v-if="isRemote"
        icon
        color="primary"
        aria-label="Refresh table"
        :disabled="isLoading"
        @click="refresh"
      >
        <v-icon>mdi-refresh</v-icon>
      </v-btn>
    </div>

    <!-- Error -->
    <v-alert v-if="error_message" type="error" text dense class="mx-4 mt-4">
      {{ error_message }}
    </v-alert>

    <!-- Data Table -->
    <v-data-table
      v-bind="$attrs"
      :headers="headers"
      :items="tableItems"
      :loading="isLoading"
      :item-key="itemKey"
      :options.sync="table_options"
      :server-items-length="serverItemsLength"
      :search="isRemote ? undefined : search"
      :footer-props="footerProps"
      :show-select="selectable"
      :value="value"
      :multi-sort="false"
      loading-text="Loading records..."
      no-data-text="No records found."
      no-results-text="No matching records found."
      v-on="$listeners"
    >
      <!-- Dynamic Slot Forwarding -->
      <template v-for="name in forwardedSlots()" #[name]="slotProps">
        <slot :name="name" v-bind="slotProps || {}" />
      </template>
    </v-data-table>
  </v-card>
</template>

<script>
const SEARCH_DELAY = 400
const PAGE_SIZE_OPTIONS = [5, 10, 25, 50, 100]

export default {
  name: 'BaseTable',

  inheritAttrs: false,

  props: {
    url: {
      type: String,
      default: '',
    },

    headers: {
      type: Array,
      default: () => [],
    },

    items: {
      type: Array,
      default: () => [],
    },

    params: {
      type: Object,
      default: () => ({}),
    },

    loading: {
      type: Boolean,
      default: false,
    },

    itemKey: {
      type: String,
      default: 'id',
    },

    pageSize: {
      type: Number,
      default: 10,
      validator: (value) => Number.isInteger(value) && value >= 1 && value <= 100,
    },

    searchable: {
      type: Boolean,
      default: true,
    },

    selectable: {
      type: Boolean,
      default: false,
    },

    value: {
      type: Array,
      default: () => [],
    },

    responseMapper: {
      type: Function,
      default: null,
    },
  },

  data() {
    return {
      remote_items: [],
      total_items: 0,

      is_loading: false,
      error_message: '',

      search: '',
      applied_search: '',
      search_timer: null,

      request_id: 0,

      table_options: {
        page: 1,
        itemsPerPage: this.pageSize,
        sortBy: [],
        sortDesc: [],
      },
    }
  },

  computed: {
    isRemote() {
      return Boolean(this.url)
    },

    isLoading() {
      return this.loading || this.is_loading
    },

    tableItems() {
      return this.isRemote ? this.remote_items : this.items
    },

    serverItemsLength() {
      return this.isRemote ? this.total_items : -1
    },

    footerProps() {
      return {
        itemsPerPageOptions: [...new Set([...PAGE_SIZE_OPTIONS, this.pageSize])].sort(
          (a, b) => a - b
        ),
      }
    },

    requestParams() {
      const { page, itemsPerPage, sortBy, sortDesc } = this.table_options

      const sortField = sortBy[0]

      const header = this.headers.find((item) => item.value === sortField)

      const sort = header?.sortKey || sortField

      return {
        ...this.params,

        page,
        limit: itemsPerPage,

        q: this.applied_search || undefined,

        sort,

        order: sort ? (sortDesc[0] ? 'desc' : 'asc') : undefined,
      }
    },

    requestKey() {
      if (!this.isRemote) return ''

      return JSON.stringify({
        url: this.url,
        params: this.requestParams,
      })
    },
  },

  watch: {
    search(value) {
      clearTimeout(this.search_timer)

      if (!this.isRemote) return

      this.search_timer = setTimeout(() => {
        this.applied_search = (value || '').trim()

        this.resetPage()
      }, SEARCH_DELAY)
    },

    url() {
      clearTimeout(this.search_timer)

      this.remote_items = []
      this.total_items = 0
      this.error_message = ''
      this.applied_search = (this.search || '').trim()

      this.resetPage()
    },

    params: {
      deep: true,

      handler() {
        this.resetPage()
      },
    },

    requestKey(value) {
      if (value) {
        this.refresh()
      } else {
        this.request_id++
        this.is_loading = false
      }
    },
  },

  mounted() {
    if (this.isRemote) {
      this.refresh()
    }
  },

  beforeDestroy() {
    clearTimeout(this.search_timer)

    this.request_id++
  },

  methods: {
    forwardedSlots() {
      return Object.keys(this.$scopedSlots).filter((name) => name !== 'toolbar')
    },

    resetPage() {
      if (this.table_options.page === 1) return

      this.table_options = {
        ...this.table_options,
        page: 1,
      }
    },

    mapResponse(response) {
      if (this.responseMapper) {
        return this.responseMapper(response)
      }

      return {
        items: response.data,

        total:
          response.pagination?.total ??
          response.pagination?.totalItems ??
          response.pagination?.totalRecords,
      }
    },

    async refresh() {
      if (!this.isRemote) return

      const requestId = ++this.request_id
      const requestKey = this.requestKey

      this.is_loading = true
      this.error_message = ''

      try {
        if (!/^\/[a-zA-Z0-9][a-zA-Z0-9/_-]*$/.test(this.url)) {
          throw new Error('Invalid API path.')
        }

        const response = await this.$api.$get(this.url, {
          params: this.requestParams,
        })

        // Ignore outdated responses
        if (requestId !== this.request_id || requestKey !== this.requestKey) {
          return
        }

        const result = this.mapResponse(response)

        const total = Number(result.total)

        if (
          !Array.isArray(result.items) ||
          result.total == null ||
          !Number.isSafeInteger(total) ||
          total < 0
        ) {
          throw new Error('Invalid table response.')
        }

        this.total_items = total

        const maxPage = Math.max(1, Math.ceil(total / this.table_options.itemsPerPage))

        if (this.table_options.page > maxPage) {
          this.table_options = {
            ...this.table_options,
            page: maxPage,
          }

          return
        }

        this.remote_items = result.items

        this.$emit('loaded', {
          items: result.items,
          total,
        })
      } catch (error) {
        if (requestId !== this.request_id || requestKey !== this.requestKey) {
          return
        }

        this.remote_items = []

        this.error_message =
          error.response?.data?.message || error.message || 'Failed to load records.'

        this.$emit('load-error', error)
      } finally {
        if (requestId === this.request_id) {
          this.is_loading = false
        }
      }
    },
  },
}
</script>

<style scoped>
.base-table {
  overflow: hidden;
}

.table-toolbar {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
}

.table-search {
  flex: 1;
  max-width: 300px;
}

.base-table ::v-deep thead {
  background-color: #f8fafc;
}
</style>
