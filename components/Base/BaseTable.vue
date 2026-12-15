<template>
  <div class="base-table">
    <div v-if="createAction || searchable || hasFilters || isRemote" class="toolbar">
      <v-btn
        v-if="createAction"
        color="primary"
        small
        depressed
        class="mr-auto"
        :disabled="createAction.disabled"
        @click="handleAction(createAction)"
      >
        <v-icon left small>mdi-plus</v-icon>
        {{ createAction.label || 'Add' }}
      </v-btn>

      <BaseInput
        v-if="searchable && !searchHeader"
        :value="search"
        placeholder="Search..."
        dense
        clearable
        hide-details
        @input="changeSearch"
      />

      <button
        v-if="searchable || hasFilters"
        type="button"
        class="clear-button"
        :disabled="isLoading"
        @click="clearFilters"
      >
        Clear filters
      </button>

      <v-btn
        v-if="searchable || hasFilters"
        color="primary"
        small
        depressed
        :disabled="isLoading"
        @click="applyFilters"
      >
        <v-icon left small>mdi-filter-outline</v-icon>
        Apply filters
      </v-btn>

      <button
        v-if="isRemote"
        type="button"
        class="icon-button"
        :disabled="isLoading"
        aria-label="Refresh"
        @click="refresh"
      >
        <v-icon small color="primary">mdi-refresh</v-icon>
      </button>
    </div>

    <div v-if="error_message" class="table-error" role="alert">{{ error_message }}</div>

    <div class="table-wrapper" :aria-busy="isLoading">
      <table class="data-table">
        <thead>
          <tr>
            <th v-if="selectable">
              <input
                type="checkbox"
                aria-label="Select page"
                :checked="allSelected"
                :indeterminate.prop="someSelected"
                :disabled="isLoading || !rows.length"
                @change="selectPage"
              />
            </th>
            <th v-for="header in columns" :key="header.value" :aria-sort="ariaSort(header)">
              <div class="header-content">
                <button
                  v-if="isSortable(header)"
                  type="button"
                  class="sort-button"
                  @click="changeSort(header)"
                >
                  {{ header.text }}
                  <v-icon small :color="sort_by === header.value ? 'primary' : 'grey'">
                    {{
                      sort_by !== header.value
                        ? 'mdi-swap-vertical'
                        : sort_desc
                        ? 'mdi-arrow-down'
                        : 'mdi-arrow-up'
                    }}
                  </v-icon>
                </button>
                <span v-else>{{ header.text }}</span>

                <BaseInput
                  v-if="header.filter && header.filter.type === 'search' && searchable"
                  :value="search"
                  :placeholder="header.filter.placeholder || 'Search...'"
                  :aria-label="`Search ${header.text}`"
                  dense
                  clearable
                  hide-details
                  class="header-filter"
                  @input="changeSearch"
                />
                <button
                  v-else-if="header.filter && header.filter.type === 'toggle'"
                  type="button"
                  class="filter-toggle"
                  :class="statusClass(header, filter_values[header.value])"
                  :aria-label="`Filter ${header.text}: ${filterLabel(header)}`"
                  @click="cycleFilter(header)"
                >
                  {{ filterLabel(header) }}
                </button>
                <component
                  :is="filterComponent(header)"
                  v-else-if="header.filter && header.filter.type !== 'search'"
                  :value="filter_values[header.value]"
                  v-bind="filterProps(header)"
                  class="header-filter"
                  @input="changeFilter(header, $event)"
                />
              </div>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr v-if="isLoading || error_message || !rows.length">
            <td :colspan="columns.length + Number(selectable)" class="table-message">
              <v-progress-circular
                v-if="isLoading"
                indeterminate
                size="24"
                width="2"
                color="primary"
              />
              <span v-else>{{
                error_message ? 'Unable to load records.' : 'No records found.'
              }}</span>
            </td>
          </tr>
          <template v-else>
            <tr
              v-for="item in rows"
              :key="read(item, itemKey)"
              :class="{ selected: selectable && isSelected(item) }"
            >
              <td v-if="selectable">
                <input
                  type="checkbox"
                  :aria-label="`Select ${read(item, itemKey)}`"
                  :checked="isSelected(item)"
                  @change="selectRow(item)"
                />
              </td>
              <td v-for="header in columns" :key="header.value" :style="{ minWidth: header.width }">
                <div v-if="header.value === 'actions'" class="row-actions">
                  <button
                    v-for="action in resolvedActions"
                    :key="action.name"
                    type="button"
                    class="icon-button"
                    :aria-label="action.label || action.name"
                    :title="action.label || action.name"
                    :disabled="action.disabled"
                    @click="handleAction(action, item)"
                  >
                    <v-icon small :color="action.color || 'secondary'">{{ action.icon }}</v-icon>
                  </button>
                </div>
                <span
                  v-else
                  :class="
                    header.format === 'status'
                      ? ['status-pill', statusClass(header, cellValue(header, item))]
                      : ''
                  "
                >
                  {{ formatCell(header, item) }}
                </span>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>

    <div class="footer">
      <label v-if="pageSizeSelectable">
        Rows per page:
        <select :value="items_per_page" @change="changePageSize(Number($event.target.value))">
          <option v-for="size in pageSizes" :key="size" :value="size">{{ size }}</option>
        </select>
      </label>
      <span v-else>Rows per page: {{ effectivePageSize }}</span>

      <div class="pagination">
        <span>
          {{ total ? (page - 1) * effectivePageSize + 1 : 0 }}–{{
            Math.min(page * effectivePageSize, total)
          }}
          of {{ total }}
        </span>
        <button
          type="button"
          class="icon-button"
          aria-label="Previous page"
          :disabled="page <= 1 || isLoading"
          @click="page--"
        >
          <v-icon small>mdi-chevron-left</v-icon>
        </button>
        <span class="current-page">{{ page }}</span>
        <button
          type="button"
          class="icon-button"
          aria-label="Next page"
          :disabled="page >= pageCount || isLoading"
          @click="page++"
        >
          <v-icon small>mdi-chevron-right</v-icon>
        </button>
      </div>
    </div>
  </div>
</template>

<script>
import BaseInput from '@/components/Base/BaseInput.vue'
import BaseAutoComplete from '@/components/Base/BaseAutoComplete.vue'
import BaseSelect from '@/components/Base/BaseSelect.vue'

const FETCH_LIMIT = 100
const MAX_CLIENT_ROWS = 2000

const DEFAULT_ACTIONS = {
  view: { label: 'View', icon: 'mdi-eye-outline', color: 'secondary' },
  edit: { label: 'Edit', icon: 'mdi-pencil-outline', color: 'primary' },
  delete: { label: 'Delete', icon: 'mdi-delete-outline', color: 'error' },
}

const JALALI_FORMAT = new Intl.DateTimeFormat('fa-IR', {
  calendar: 'persian',
  numberingSystem: 'latn',
  timeZone: 'Asia/Tehran',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
})

export default {
  name: 'BaseTable',
  components: { BaseInput, BaseAutoComplete, BaseSelect },
  props: {
    url: { type: String, default: '' },
    method: { type: String, default: 'GET' },
    headers: { type: Array, default: () => [] },
    items: { type: Array, default: () => [] },
    params: { type: Object, default: () => ({}) },
    loading: { type: Boolean, default: false },
    itemKey: { type: String, default: 'id' },
    pageSize: {
      type: Number,
      default: 10,
      validator: (v) => Number.isInteger(v) && v > 0 && v <= 100,
    },
    pageSizeSelectable: { type: Boolean, default: true },
    searchable: { type: Boolean, default: true },
    selectable: { type: Boolean, default: false },
    value: { type: Array, default: () => [] },
    createAction: { type: Object, default: null },
    actions: { type: Array, default: () => [] },
    requestMapper: { type: Function, default: null },
    responseMapper: { type: Function, default: null },
  },
  data() {
    return {
      remote_items: [],
      remote_total: 0,
      remote_page_size: null,
      is_loading: false,
      error_message: '',
      search: '',
      applied_search: '',
      filter_values: {},
      applied_filters: {},
      request_id: 0,
      page: 1,
      items_per_page: this.pageSize,
      sort_by: '',
      sort_desc: false,
    }
  },
  computed: {
    isRemote() {
      return Boolean(this.url)
    },
    isLoading() {
      return this.loading || this.is_loading
    },
    resolvedActions() {
      return this.actions.map((action) => ({
        ...DEFAULT_ACTIONS[action.name],
        ...action,
      }))
    },
    columns() {
      return this.actions.length && !this.headers.some((h) => h.value === 'actions')
        ? [...this.headers, { text: 'Actions', value: 'actions', sortable: false }]
        : this.headers
    },
    searchHeader() {
      return this.headers.find((h) => h.filter?.type === 'search')
    },
    hasFilters() {
      return this.headers.some((h) => h.filter && h.filter.type !== 'search')
    },
    activeFilters() {
      return this.headers.filter(
        (h) =>
          h.filter && h.filter.type !== 'search' && this.hasValue(this.applied_filters[h.value])
      )
    },
    hybridMode() {
      return this.isRemote && this.activeFilters.some((h) => !h.filter.server)
    },
    clientMode() {
      return !this.isRemote || this.hybridMode
    },
    filteredItems() {
      let items = [...(this.isRemote ? this.remote_items : this.items)]

      if (!this.isRemote && this.searchable && this.applied_search) {
        const headers = this.searchHeader ? [this.searchHeader] : this.headers

        items = items.filter((item) =>
          headers.some((h) =>
            String(this.cellValue(h, item) ?? '')
              .toLowerCase()
              .includes(this.applied_search.toLowerCase())
          )
        )
      }

      const filters = this.activeFilters.filter((h) => !this.isRemote || !h.filter.server)

      items = items.filter((item) => filters.every((h) => this.matchesFilter(h, item)))

      if (this.clientMode && this.sort_by) {
        const header = this.headers.find((h) => h.value === this.sort_by)

        if (header)
          items.sort((a, b) => {
            const first = this.cellValue(header, a)
            const second = this.cellValue(header, b)
            const result =
              typeof first === 'number' && typeof second === 'number'
                ? first - second
                : String(first ?? '').localeCompare(String(second ?? ''), undefined, {
                    numeric: true,
                  })

            return this.sort_desc ? -result : result
          })
      }

      return items
    },
    total() {
      return this.clientMode ? this.filteredItems.length : this.remote_total
    },
    effectivePageSize() {
      return !this.clientMode && this.remote_page_size ? this.remote_page_size : this.items_per_page
    },
    pageCount() {
      return Math.max(1, Math.ceil(this.total / this.effectivePageSize))
    },
    pageSizes() {
      return [...new Set([5, 10, 25, 50, 100, this.pageSize])].sort((a, b) => a - b)
    },
    rows() {
      if (!this.clientMode) return this.remote_items

      const start = (this.page - 1) * this.items_per_page
      return this.filteredItems.slice(start, start + this.items_per_page)
    },
    allSelected() {
      return this.rows.length > 0 && this.rows.every(this.isSelected)
    },
    someSelected() {
      return !this.allSelected && this.rows.some(this.isSelected)
    },
    requestParams() {
      const filters = {}

      this.activeFilters.forEach((h) => {
        if (h.filter.server) filters[h.filter.param || h.value] = this.applied_filters[h.value]
      })

      const header = this.headers.find((h) => h.value === this.sort_by)
      const sort = !this.hybridMode && header ? header.sortKey || header.value : undefined

      return {
        ...this.params,
        ...filters,
        page: this.hybridMode ? 1 : this.page,
        limit: this.hybridMode ? FETCH_LIMIT : this.items_per_page,
        q: this.searchable ? this.applied_search || undefined : undefined,
        sort,
        order: sort ? (this.sort_desc ? 'desc' : 'asc') : undefined,
      }
    },
    requestKey() {
      return this.isRemote
        ? JSON.stringify([this.url, this.method, this.hybridMode, this.requestParams])
        : ''
    },
  },
  watch: {
    url() {
      this.remote_items = []
      this.remote_total = 0
      this.remote_page_size = null
      this.clearFilters()
    },
    params: {
      deep: true,
      handler() {
        this.page = 1
      },
    },
    total() {
      if (!this.isRemote) this.page = Math.min(this.page, this.pageCount)
    },
    requestKey(value) {
      if (value) this.refresh()
      else {
        this.request_id++
        this.is_loading = false
        this.error_message = ''
      }
    },
  },
  mounted() {
    this.refresh()
  },
  beforeDestroy() {
    this.request_id++
  },
  methods: {
    read(item, path) {
      return path.split('.').reduce((value, key) => value?.[key], item)
    },
    cellValue(header, item) {
      return header.getValue ? header.getValue(item) : this.read(item, header.value)
    },
    hasValue(value) {
      return value != null && String(value).trim() !== ''
    },
    handleAction(action, item) {
      if (action.disabled) return

      if (typeof action.handler === 'function') {
        return action.handler(item)
      }

      this.$emit(action.name, item)
    },
    filterComponent(header) {
      return (
        { autocomplete: 'BaseAutoComplete', select: 'BaseSelect' }[header.filter.type] ||
        'BaseInput'
      )
    },
    filterProps(header) {
      const filter = header.filter
      const props = {
        dense: true,
        clearable: true,
        hideDetails: true,
        placeholder: filter.placeholder || header.text,
        'aria-label': `Filter ${header.text}`,
        createAction: { type: Object, default: null },
      }

      return ['autocomplete', 'select'].includes(filter.type)
        ? {
            ...props,
            items: filter.items || [],
            itemText: filter.itemText || 'text',
            itemValue: filter.itemValue || 'value',
          }
        : { ...props, type: 'text', ...(filter.type === 'number' ? { inputmode: 'decimal' } : {}) }
    },
    changeSearch(value) {
      this.search = value || ''
    },
    changeFilter(header, value) {
      this.$set(this.filter_values, header.value, value)
    },

    applyFilters() {
      this.applied_search = this.search.trim()
      this.applied_filters = { ...this.filter_values }
      this.page = 1
    },
    clearFilters() {
      this.search = ''
      this.filter_values = {}
      this.applyFilters()
    },
    filterLabel(header) {
      return (
        header.filter.items.find(
          (option) => option.value === (this.filter_values[header.value] ?? null)
        )?.text || 'All'
      )
    },
    cycleFilter(header) {
      const options = header.filter.items
      const current = options.findIndex(
        (option) => option.value === (this.filter_values[header.value] ?? null)
      )

      if (options.length) this.changeFilter(header, options[(current + 1) % options.length].value)
    },
    normalizeDigits(value) {
      return String(value).replace(/[۰-۹٠-٩]/g, (digit) =>
        String('۰۱۲۳۴۵۶۷۸۹٠١٢٣٤٥٦٧٨٩'.indexOf(digit) % 10)
      )
    },
    matchesFilter(header, item) {
      const value = this.cellValue(header, item)
      const filter = this.applied_filters[header.value]

      if (value == null) return false

      switch (header.filter.type) {
        case 'date':
          return this.jalaliDate(value).startsWith(this.normalizeDigits(filter).trim())
        case 'toggle':
        case 'autocomplete':
        case 'select':
          return String(value) === String(filter)
        case 'number':
          return Number(value) === Number(this.normalizeDigits(filter))
        default:
          return String(value).toLowerCase().includes(String(filter).trim().toLowerCase())
      }
    },
    jalaliDate(value) {
      if (value == null || value === '') return '-'

      const date = new Date(value)

      if (Number.isNaN(date.getTime())) return '-'

      const parts = JALALI_FORMAT.formatToParts(date)

      return ['year', 'month', 'day']
        .map((type) => parts.find((p) => p.type === type).value)
        .join('/')
    },
    formatCell(header, item) {
      const value = this.cellValue(header, item)

      if (value == null) return '-'
      if (typeof header.format === 'function') return header.format(value, item)
      if (header.format === 'jalali') return this.jalaliDate(value)

      if (header.format === 'currency') {
        try {
          return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: item.currency || header.currency || 'USD',
          }).format(value)
        } catch {
          return String(value)
        }
      }

      return header.labels?.[value] ?? value
    },
    statusClass(header, value) {
      return {
        'status-success': header.colors?.[value] === 'success',
        'status-error': header.colors?.[value] === 'error',
      }
    },
    isSortable(header) {
      return header.sortable === true && header.value !== 'actions'
    },
    ariaSort(header) {
      return this.isSortable(header)
        ? this.sort_by === header.value
          ? this.sort_desc
            ? 'descending'
            : 'ascending'
          : 'none'
        : undefined
    },
    changeSort(header) {
      if (this.sort_by !== header.value) {
        this.sort_by = header.value
        this.sort_desc = false
      } else if (!this.sort_desc) this.sort_desc = true
      else {
        this.sort_by = ''
        this.sort_desc = false
      }

      this.page = 1
    },
    changePageSize(size) {
      this.items_per_page = size
      this.page = 1
    },
    isSelected(item) {
      return this.value.some(
        (entry) => this.read(entry, this.itemKey) === this.read(item, this.itemKey)
      )
    },
    selectRow(item) {
      const key = this.read(item, this.itemKey)

      this.$emit(
        'input',
        this.isSelected(item)
          ? this.value.filter((entry) => this.read(entry, this.itemKey) !== key)
          : [...this.value, item]
      )
    },
    selectPage(event) {
      const keys = new Set(this.rows.map((item) => this.read(item, this.itemKey)))
      const rest = this.value.filter((item) => !keys.has(this.read(item, this.itemKey)))

      this.$emit('input', event.target.checked ? [...rest, ...this.rows] : rest)
    },
    async fetchPage(url, params) {
      const request = this.requestMapper ? this.requestMapper(params) : { params }

      const response = await this.$api.$request({
        ...request,
        url,
        method: this.method,
      })

      const result = this.responseMapper
        ? this.responseMapper(response)
        : {
            items: response.data,
            total:
              response.pagination?.total ??
              response.pagination?.totalItems ??
              response.pagination?.totalRecords ??
              response.pagination?.totalCount,
            pageSize: response.pagination?.pageSize,
          }

      const total = Number(result.total)
      const pageSize = Number(result.pageSize)

      if (
        !Array.isArray(result.items) ||
        result.total == null ||
        !Number.isSafeInteger(total) ||
        total < 0
      )
        throw new Error('Invalid table response.')

      return {
        items: result.items,
        total,
        pageSize: Number.isSafeInteger(pageSize) && pageSize > 0 ? pageSize : null,
      }
    },
    async refresh() {
      if (!this.isRemote) return

      const id = ++this.request_id
      const key = this.requestKey
      const url = this.url
      const params = this.requestParams
      const hybrid = this.hybridMode

      // Ignore stale responses.
      const current = () => id === this.request_id && key === this.requestKey

      this.is_loading = true
      this.error_message = ''

      try {
        if (!/^\/[a-zA-Z0-9][a-zA-Z0-9/_-]*$/.test(url)) throw new Error('Invalid API path.')

        const result = await this.fetchPage(url, params)

        if (!current()) return

        // Collect all pages for local filters.
        if (hybrid) {
          if (result.total > MAX_CLIENT_ROWS)
            throw new Error('Too many records. Narrow your search first.')

          for (let page = 2; result.items.length < result.total; page++) {
            const next = await this.fetchPage(url, { ...params, page })

            if (!current()) return

            if (!next.items.length || next.total !== result.total)
              throw new Error('Inconsistent paginated response.')

            result.items = [...result.items, ...next.items]
          }

          const keys = result.items.map((item) => this.read(item, this.itemKey))

          if (
            keys.length !== result.total ||
            keys.some((v) => v == null) ||
            new Set(keys).size !== keys.length
          )
            throw new Error('Inconsistent paginated response.')
        }

        this.remote_items = result.items
        this.remote_total = result.total
        this.remote_page_size = result.pageSize

        if (this.page > this.pageCount) {
          this.page = this.pageCount

          if (!this.clientMode) return
        }

        this.$emit('loaded', result)
      } catch (error) {
        if (!current()) return

        this.remote_items = []
        this.remote_total = 0
        this.remote_page_size = null
        this.error_message =
          error.response?.data?.message || error.message || 'Failed to load records.'

        this.$emit('load-error', error)
      } finally {
        if (id === this.request_id) this.is_loading = false
      }
    },
  },
}
</script>

<style scoped>
.base-table {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  overflow: hidden;
}

.table-wrapper {
  width: 100%;
  overflow-x: auto;
}

.data-table {
  width: max-content;
  min-width: 100%;
  border-collapse: collapse;
  text-align: left;
}

.data-table th,
.data-table td {
  padding: 12px 14px;
  white-space: nowrap;
}

.data-table th {
  background: #f5f8f6;
  color: #475569;
  font-size: 12px;
  font-weight: 600;
  vertical-align: top;
}

.data-table td {
  color: #334155;
  font-size: 13px;
  border-top: 1px solid #edf2ef;
  vertical-align: middle;
}

.data-table tbody tr:hover,
.selected {
  background: #f0f8f3;
}

.header-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
}

.header-content > span,
.sort-button {
  min-height: 20px;
  display: inline-flex;
  align-items: center;
}

.header-filter {
  width: 100%;
  min-width: 125px;
  max-width: 180px;
  flex: none;
}

.header-filter ::v-deep .v-input,
.header-filter ::v-deep input {
  font-size: 12px;
}

.header-filter ::v-deep .v-input__slot {
  min-height: 34px !important;
  background: #fff;
  border-radius: 6px;
}

.toolbar,
.footer {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  padding: 12px 14px;
  font-size: 12px;
  color: #64748b;
}

.toolbar {
  justify-content: flex-end;
  border-bottom: 1px solid #e2e8f0;
}

.toolbar ::v-deep .base-input {
  max-width: 240px;
  margin-right: auto;
}

.footer {
  justify-content: space-between;
  border-top: 1px solid #e2e8f0;
}

.footer label,
.pagination,
.row-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.footer select {
  appearance: auto;
  background: #fff;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 5px 8px;
  cursor: pointer;
}

.current-page {
  background: #2f9e6b;
  color: #fff;
  padding: 5px 10px;
  border-radius: 5px;
}

.sort-button,
.icon-button {
  display: inline-flex;
  align-items: center;
  gap: 4px;
}

.sort-button:hover {
  color: #2f9e6b;
}

.icon-button {
  width: 30px;
  height: 30px;
  justify-content: center;
  border-radius: 6px;
}

.clear-button {
  padding: 6px 10px;
  border-radius: 6px;
}

.icon-button:hover:not(:disabled),
.clear-button:hover {
  background: #e8f5ee;
  color: #2f9e6b;
}

button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.filter-toggle,
.status-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 5px 10px;
  border-radius: 5px;
  background: #edf2f0;
  color: #64748b;
  font-size: 11px;
  font-weight: 500;
}

.filter-toggle {
  min-height: 34px;
  cursor: pointer;
}

.filter-toggle:hover {
  filter: brightness(0.96);
}

.status-success {
  background: #e8f5ee;
  color: #237b53;
}

.status-error {
  background: #fef2f2;
  color: #dc2626;
}

.data-table .table-message {
  padding: 40px;
  text-align: center;
  color: #64748b;
}

.table-error {
  padding: 12px 14px;
  background: #fef2f2;
  color: #dc2626;
  font-size: 13px;
}

input[type='checkbox'] {
  accent-color: #2f9e6b;
  cursor: pointer;
}

button:focus-visible,
select:focus-visible {
  outline: 2px solid #2f9e6b;
  outline-offset: 2px;
}
</style>
