<template>
  <div class="base-input">
    <BaseLabel v-if="label" :label="label" :for-id="id" />
    <v-select
      :value="value"
      :items="items"
      :label="label"
      :placeholder="placeholder"
      :item-text="itemText"
      :item-value="itemValue"
      :rules="rules"
      :multiple="multiple"
      :clearable="clearable"
      :disabled="disabled"
      :readonly="readonly"
      :loading="loading"
      :dense="dense"
      :outlined="outlined"
      :chips="chips"
      :return-object="returnObject"
      :hide-details="hideDetails"
      :prepend-inner-icon="prependInnerIcon"
      :append-icon="appendIcon"
      v-bind="$attrs"
      v-on="$listeners"
    >
    </v-select>
  </div>
</template>

<script>
import BaseLabel from './BaseLabel.vue'
export default {
  name: 'BaseSelect',

  components: {
    BaseLabel,
  },

  inheritAttrs: false,

  props: {
    value: {
      type: [String, Number, Array, Object],
      default: null,
    },

    items: {
      type: Array,
      default: () => [],
    },

    label: {
      type: String,
      default: '',
    },

    placeholder: {
      type: String,
      default: '',
    },

    itemText: {
      type: String,
      default: 'text',
    },

    itemValue: {
      type: String,
      default: 'value',
    },

    rules: {
      type: Array,
      default: () => [],
    },

    multiple: {
      type: Boolean,
      default: false,
    },

    clearable: {
      type: Boolean,
      default: false,
    },

    disabled: {
      type: Boolean,
      default: false,
    },

    readonly: {
      type: Boolean,
      default: false,
    },

    loading: {
      type: Boolean,
      default: false,
    },

    dense: {
      type: Boolean,
      default: false,
    },

    outlined: {
      type: Boolean,
      default: true,
    },

    chips: {
      type: Boolean,
      default: false,
    },

    returnObject: {
      type: Boolean,
      default: false,
    },

    hideDetails: {
      type: [Boolean, String],
      default: false,
    },

    prependInnerIcon: {
      type: String,
      default: undefined,
    },

    appendIcon: {
      type: String,
      default: undefined,
    },
  },
}
</script>

<style>
.base-input {
  width: 100%;
}
</style>
