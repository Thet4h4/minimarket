<template>
  <v-container fluid class="pa-6">
    <h1 class="text-h5 font-weight-bold mb-2">Dashboard</h1>

    <p class="grey--text text--darken-1">Welcome back, {{ user.name || 'Admin' }}.</p>

    <v-divider class="my-5" />

    <div class="d-flex flex-wrap dashboard-actions">
      <v-btn v-for="item in sections" :key="item.path" :to="item.path" outlined color="primary">
        <v-icon left small>
          {{ item.icon }}
        </v-icon>

        {{ item.title }}
      </v-btn>
    </div>
  </v-container>
</template>

<script>
import { ADMIN_SECTIONS } from '@/constants/admin'

export default {
  layout: 'admin',

  computed: {
    sections() {
      return ADMIN_SECTIONS
    },

    user() {
      return this.$store.state.user || {}
    },
  },
}
</script>

<style scoped>
.dashboard-actions {
  gap: 12px;
}
</style>
