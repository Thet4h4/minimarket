<template>
  <BasePriceInput v-model="price" prepend-inner-icon="mdi-currency-usd" label="Price" />
</template>

<script>
export default {
  data() {
    return {
      price: '',
    }
  },
}
</script>

<style></style>
