<template>
  <v-app>
    <v-navigation-drawer v-model="drawer" app>
      <v-list nav>
        <v-list-item>
          <v-list-item-content>
            <v-list-item-title class="font-weight-bold"> My Account </v-list-item-title>

            <v-list-item-subtitle>
              {{ displayName }}
            </v-list-item-subtitle>
          </v-list-item-content>
        </v-list-item>

        <v-divider class="my-3" />

        <v-list-item v-for="item in navItems" :key="item.to" :to="item.to" exact link>
          <v-list-item-icon>
            <v-icon>{{ item.icon }}</v-icon>
          </v-list-item-icon>

          <v-list-item-title>
            {{ item.title }}
          </v-list-item-title>
        </v-list-item>

        <v-divider class="my-3" />

        <v-list-item to="/" link>
          <v-list-item-icon>
            <v-icon>mdi-store-outline</v-icon>
          </v-list-item-icon>

          <v-list-item-title> Back to Shop </v-list-item-title>
        </v-list-item>
      </v-list>

      <template #append>
        <v-divider />

        <v-list nav>
          <v-list-item :disabled="logout_loading" @click="handleLogout">
            <v-list-item-icon>
              <v-icon color="error">mdi-logout</v-icon>
            </v-list-item-icon>

            <v-list-item-title class="error--text"> Logout </v-list-item-title>
          </v-list-item>
        </v-list>
      </template>
    </v-navigation-drawer>

    <v-app-bar app flat>
      <v-app-bar-nav-icon @click="drawer = !drawer" />

      <v-toolbar-title>My Account</v-toolbar-title>
    </v-app-bar>

    <v-main>
      <v-container>
        <nuxt v-if="ready && isAuthenticated" />
      </v-container>
    </v-main>
  </v-app>
</template>

<script>
import { ACCOUNT_NAV_ITEMS } from '@/constants/account'

export default {
  middleware: 'auth',

  data() {
    return {
      drawer: null,
      ready: false,
      logout_loading: false,
    }
  },

  computed: {
    navItems() {
      return ACCOUNT_NAV_ITEMS
    },

    user() {
      return this.$store.state.user || {}
    },

    isAuthenticated() {
      return this.$store.getters.isAuthenticated
    },

    displayName() {
      const fullName = [this.user.first_name, this.user.last_name].filter(Boolean).join(' ')

      return fullName || this.user.username || 'User'
    },
  },

  watch: {
    isAuthenticated(value) {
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
