<template>
  <v-container fluid class="pa-6">
    <h1 class="text-h5 font-weight-bold mb-2">Products</h1>

    <p class="grey--text text--darken-1">Manage your products.</p>

    <v-divider class="my-5" />
    <BaseTable :headers="headers" :items="products" :loading="loading" />
  </v-container>
</template>

<script>
export default {
  layout: 'admin',
}
</script>
