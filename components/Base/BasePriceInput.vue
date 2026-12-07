<template>
  <BaseInput
    v-bind="$attrs"
    :value="displayValue"
    type="text"
    inputmode="decimal"
    v-on="forwardedListeners"
    @input="handleInput"
  />
</template>

<script>
import BaseInput from './BaseInput.vue'

export default {
  name: 'BasePriceInput',

  components: {
    BaseInput,
  },

  inheritAttrs: false,

  props: {
    value: {
      type: Number,
      default: null,
    },
  },

  data() {
    return {
      displayValue: '',
    }
  },

  computed: {
    forwardedListeners() {
      const listeners = { ...this.$listeners }

      delete listeners.input

      return listeners
    },
  },

  watch: {
    value: {
      immediate: true,
      handler(newValue) {
        if (newValue !== this.parseValue(this.displayValue)) {
          this.displayValue = this.formatValue(newValue)
        }
      },
    },
  },

  methods: {
    formatValue(value) {
      if (value === null || value === undefined) return ''

      const [integer, decimal] = String(value).split('.')

      const formattedInteger = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',')

      return decimal === undefined ? formattedInteger : `${formattedInteger}.${decimal}`
    },

    parseValue(value) {
      if (!value) return null

      const number = Number(value.replace(/,/g, ''))

      return Number.isFinite(number) ? number : null
    },

    handleInput(value) {
      const rawValue = String(value ?? '').replace(/,/g, '')

      if (!/^\d*(\.\d{0,2})?$/.test(rawValue)) return

      this.displayValue = this.formatValue(rawValue)

      this.$emit('input', this.parseValue(rawValue))
    },
  },
}
</script>
