<template>
  <div class="base-price-input">
    <BaseLabel v-if="label" :label="label" :for-id="id" :required="required" />

    <v-text-field
      :value="displayValue"
      @input="handleInput"
      :id="id"
      type="price"
      :rules="rules"
      :prepend-inner-icon="prependInnerIcon"
      :append-icon="appendIcon"
      :color="color"
      :background-color="backgroundColor"
      :readonly="readonly"
      :disabled="disabled"
      :width="width"
      :height="height"
      :maxlength="maxlength"
      :dense="dense"
      :filled="filled"
      :solo="solo"
      :rounded="rounded"
      :placeholder="placeholder"
      :class="customClass"
      outlined
    />
  </div>
</template>

<script>
import BaseLabel from './BaseLabel.vue'
export default {
  name: 'BasePriceInput',

  components: {
    BaseLabel,
  },

  inheritAttrs: false,

  props: {
    value: {
      type: [String, Number],
      default: '',
    },
    type: {
      type: String,
      default: 'text',
    },
    label: {
      type: String,
      default: '',
    },
    rules: {
      type: Array,
      default: () => [],
    },
    id: {
      type: String,
      default: undefined,
    },
    prependInnerIcon: {
      type: String,
      default: undefined,
    },
    appendIcon: {
      type: String,
      default: undefined,
    },
    color: {
      type: String,
      default: undefined,
    },
    backgroundColor: {
      type: String,
      default: undefined,
    },
    readonly: {
      type: Boolean,
      default: false,
    },
    required: {
      type: Boolean,
      default: false,
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    width: {
      type: [String, Number],
      default: undefined,
    },
    height: {
      type: [String, Number],
      default: undefined,
    },
    maxlength: {
      type: [String, Number],
      default: undefined,
    },
    dense: {
      type: Boolean,
      default: false,
    },
    filled: {
      type: Boolean,
      default: false,
    },
    solo: {
      type: Boolean,
      default: false,
    },
    rounded: {
      type: Boolean,
      default: false,
    },
    placeholder: {
      type: String,
      default: '',
    },
    customClass: {
      type: Array,
      default: () => [],
    },
  },
  data() {
    return {
      displayValue: '',
    }
  },

  watch: {
    value(newValue) {
      this.formatValue(newValue)
    },
  },

  mounted() {
    this.formatValue(this.value)
  },

  methods: {
    formatValue(value) {
      if (value === '' || value === null || value === undefined) {
        this.displayValue = ''
        return
      }

      this.displayValue = Number(value).toLocaleString('en-US')
    },

    handleInput(value) {
      const rawValue = value.replace(/[^\d]/g, '')
      this.formatValue(rawValue)

      this.$emit('input', rawValue)
    },
  },
}
</script>

<style scoped>
.base-price-input {
  width: 100%;
  max-width: 300px;
}
</style>
