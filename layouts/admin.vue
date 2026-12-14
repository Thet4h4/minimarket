<template>
  <v-app>
    <v-navigation-drawer v-model="drawer" app width="220" color="white">
      <div class="pa-5">
        <div class="text-h6 font-weight-bold">MiniMarket</div>

        <div class="text-caption grey--text">Admin Panel</div>
      </div>

      <v-divider />

      <v-list nav dense>
        <v-list-item v-for="item in visibleNavItems" :key="item.to" :to="item.to" exact link>
          <v-list-item-icon>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-icon>

          <v-list-item-content>
            <v-list-item-title>
              {{ item.title }}
            </v-list-item-title>
          </v-list-item-content>
        </v-list-item>
      </v-list>

      <template #append>
        <v-divider />

        <v-list nav>
          <v-list-item :disabled="logout_loading" @click="handleLogout">
            <v-list-item-icon>
              <v-icon color="error">mdi-logout</v-icon>
            </v-list-item-icon>

            <v-list-item-content>
              <v-list-item-title class="error--text"> Logout </v-list-item-title>
            </v-list-item-content>
          </v-list-item>
        </v-list>
      </template>
    </v-navigation-drawer>

    <v-app-bar app color="white" flat height="64">
      <v-app-bar-nav-icon @click="drawer = !drawer" />

      <v-toolbar-title> Admin Panel </v-toolbar-title>

      <v-spacer />

      <client-only>
        <span class="text-body-2 mr-3 d-none d-sm-inline">
          {{ user.name || 'Admin' }}
        </span>
      </client-only>

      <v-avatar size="36" color="grey lighten-3">
        <v-icon>mdi-account-outline</v-icon>
      </v-avatar>
    </v-app-bar>

    <v-main class="admin-main">
      <nuxt v-if="ready && isAdmin" />

      <div v-else class="admin-loading">
        <v-progress-circular indeterminate color="primary" />
      </div>
    </v-main>
  </v-app>
</template>

<script>
import { ADMIN_SECTIONS } from '@/constants/admin'
import { ADMIN_NAV_ITEMS } from '@/constants/admin'
export default {
  middleware: 'admin',

  data() {
    return {
      drawer: null,
      ready: false,
      logout_loading: false,
    }
  },

  computed: {
    sections() {
      return ADMIN_SECTIONS
    },

    user() {
      return this.$store.state.user || {}
    },

    isAdmin() {
      return this.$store.getters.isAdmin
    },

    isAuthenticated() {
      return this.$store.getters.isAuthenticated
    },
    visibleNavItems() {
      return ADMIN_NAV_ITEMS.filter((item) => this.$store.getters.canAccessAdminPage(item.to))
    },
  },

  watch: {
    isAdmin(value) {
      if (this.ready && !value) {
        this.checkAccess()
      }
    },
  },

  mounted() {
    this.ready = true
    this.checkAccess()
  },

  methods: {
    checkAccess() {
      if (!this.isAuthenticated) {
        return this.$router.replace('/login')
      }

      if (!this.isAdmin) {
        return this.$nuxt.error({
          statusCode: 403,
          message: 'Access denied.',
        })
      }
    },
    async handleLogout() {
      if (this.logout_loading) return

      this.logout_loading = true

      try {
        await this.$store.dispatch('logout')
      } catch {
        // Local authentication has already been cleared.
      } finally {
        this.logout_loading = false
      }
    },
  },
}
</script>

<style scoped>
.admin-main {
  background-color: #f5f6f8;
}

.admin-loading {
  min-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
