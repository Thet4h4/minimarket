<template>
  <div class="base-input">
    <BaseLabel v-if="label" :label="label" :required="required" />

    <v-text-field
      :id="id"
      :value="value"
      :type="type"
      :label="label"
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
      v-bind="$attrs"
      v-on="$listeners"
    />
  </div>
</template>

<script>
import BaseLabel from './BaseLabel.vue'
export default {
  name: 'BaseInput',

  comments: {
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
      default: () => {},
    },
  },
}
</script>

<style>
.base-input {
  width: 100%;
}
</style>
