<template>
  <div class="base-autocomplete">
    <BaseLabel v-if="label" :label="label" :for-id="id" :required="required" />

    <v-autocomplete
      v-bind="$attrs"
      :id="id"
      :value="value"
      :items="items"
      :item-text="itemText"
      :item-value="itemValue"
      :placeholder="placeholder"
      :required="required"
      :rules="resolvedRules"
      :error-messages="errorMessages"
      :disabled="disabled"
      :readonly="readonly"
      :clearable="clearable"
      :outlined="isOutlined"
      :filled="filled"
      :solo="solo"
      :dense="dense"
      :color="color"
      :prepend-inner-icon="prependInnerIcon"
      :append-icon="appendIcon"
      :hide-details="hideDetails"
      :multiple="multiple"
      :chips="chips"
      :return-object="returnObject"
      v-on="$listeners"
    />
  </div>
</template>

<script>
import BaseLabel from './BaseLabel.vue'

export default {
  name: 'BaseAutoComplete',

  components: {
    BaseLabel,
  },

  inheritAttrs: false,

  props: {
    value: {
      type: [String, Number, Array, Object, Boolean],
      default: null,
    },
    id: {
      type: String,
      default: undefined,
    },
    label: {
      type: String,
      default: '',
    },
    items: {
      type: Array,
      default: () => [],
    },
    itemText: {
      type: String,
      default: 'text',
    },
    itemValue: {
      type: String,
      default: 'value',
    },
    placeholder: {
      type: String,
      default: '',
    },
    required: {
      type: Boolean,
      default: false,
    },
    rules: {
      type: [String, Array],
      default: '',
    },
    errorMessages: {
      type: [String, Array],
      default: () => [],
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    readonly: {
      type: Boolean,
      default: false,
    },
    clearable: {
      type: Boolean,
      default: false,
    },
    outlined: {
      type: Boolean,
      default: true,
    },
    filled: {
      type: Boolean,
      default: false,
    },
    solo: {
      type: Boolean,
      default: false,
    },
    dense: {
      type: Boolean,
      default: false,
    },
    color: {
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
    hideDetails: {
      type: [Boolean, String],
      default: false,
    },
    multiple: {
      type: Boolean,
      default: false,
    },
    chips: {
      type: Boolean,
      default: false,
    },
    returnObject: {
      type: Boolean,
      default: false,
    },
  },

  computed: {
    isOutlined() {
      return this.outlined && !this.filled && !this.solo
    },

    resolvedRules() {
      if (Array.isArray(this.rules)) return this.rules

      const validators = this.$rules

      const presets = {
        required: [validators.required],
      }

      return presets[this.rules] || []
    },
  },
}
</script>

<style scoped>
.base-autocomplete {
  width: 100%;
}
</style>
