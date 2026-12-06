<template>
  <label :for="forId" class="d-block mb-2 font-weight-medium text-body-2 black--text">
    {{ label }}

    <span v-if="required" class="grey--text">*</span>
  </label>
</template>

<script>
export default {
  name: 'BaseLabel',

  props: {
    label: {
      type: String,
      required: true,
    },
    forId: {
      type: String,
      default: null,
    },
    required: {
      type: Boolean,
      default: false,
    },
  },
}
</script>

<style scoped></style>
