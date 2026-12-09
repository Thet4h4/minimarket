<template>
  <div class="base-input">
    <BaseLabel v-if="label" :label="label" :for-id="id" :required="required" />

    <v-text-field
      v-bind="$attrs"
      :id="id"
      :value="value"
      :type="type"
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
      v-on="$listeners"
    />
  </div>
</template>

<script>
import BaseLabel from './BaseLabel.vue'

export default {
  name: 'BaseInput',

  components: {
    BaseLabel,
  },

  inheritAttrs: false,

  props: {
    value: {
      type: [String, Number],
      default: '',
    },
    id: {
      type: String,
      default: undefined,
    },
    label: {
      type: String,
      default: '',
    },
    type: {
      type: String,
      default: 'text',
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
        email: [validators.required, validators.email],
        password: [validators.required, validators.password],
        phone: [validators.required, validators.phone],
        username: [validators.required, validators.username],
        postalCode: [validators.required, validators.postalCode],
      }

      return presets[this.rules] || []
    },
  },
}
</script>

<style scoped>
.base-input {
  width: 100%;
}
</style>
