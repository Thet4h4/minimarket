<template>
  <v-text-field
    :value="value"
    :type="type"
    :label="label"
    :rules="rules"
    :prepend-inner-icon="prependInnerIcon"
    :append-icon="appendIcon"
    outlined
    v-bind="$attrs"
    v-on="$listeners"
  />
</template>

<script>
export default {
  name: 'BaseInput',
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

    prependInnerIcon: {
      type: String,
      default: null,
    },

    appendIcon: {
      type: String,
      default: null,
    },
  },
}
</script>
