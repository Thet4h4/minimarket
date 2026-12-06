<template>
  <div class="base-autocomplete">
    <BaseLabel v-if="label" :label="label" />

    <v-autocomplete
      v-bind="$attrs"
      v-on="$listeners"
      :value="value"
      :items="items"
      :item-text="itemText"
      :item-value="itemValue"
      :label="label"
      :multiple="multiple"
      :chips="chips"
      outlined
    />
  </div>
</template>

<script>
import BaseLabel from '~/components/Base/BaseLabel.vue'

export default {
  name: 'BaseAutoComplete',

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

    itemText: {
      type: String,
      default: null,
    },

    itemValue: {
      type: String,
      default: null,
    },
    multiple: {
      type: Boolean,
      default: false,
    },

    chips: {
      type: Boolean,
      default: false,
    },
  },
}
</script>

<style scoped>
.base-autocomplete {
  width: 100%;
}
</style>
