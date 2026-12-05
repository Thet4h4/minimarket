<template>
  <label class="base-label">
    {{ label }}

    <span v-if="required" class="required">*</span>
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

    required: {
      type: Boolean,
      default: false,
    },
  },
}
</script>

<style scoped>
.base-label {
  display: block;
  margin-bottom: 8px;
  font-size: 14px;
  font-weight: 600;
  color: #334155;
}

.required {
  color: #ef4444;
  margin-left: 3px;
}
</style>
