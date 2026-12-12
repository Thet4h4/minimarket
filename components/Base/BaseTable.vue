<template>
  <v-data-table
    v-bind="$attrs"
    :headers="headers"
    :items="items"
    :loading="loading"
    :item-key="itemKey"
    v-on="$listeners"
  />
</template>

<script>
export default {
  name: 'BaseTable',

  inheritAttrs: false,

  props: {
    headers: {
      type: Array,
      default: () => [],
    },

    items: {
      type: Array,
      default: () => [],
    },

    loading: {
      type: Boolean,
      default: false,
    },

    itemKey: {
      type: String,
      default: 'id',
    },
  },
}
</script>
