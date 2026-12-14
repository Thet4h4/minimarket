<template>
  <v-app>
    <!-- Navbar -->
    <v-app-bar app height="64" color="white" elevation="1">
      <v-app-bar-nav-icon class="d-md-none" @click="drawer = !drawer" />

      <!-- Brand -->
      <nuxt-link to="/" class="brand">
        <v-icon color="primary" large> mdi-store </v-icon>

        <span>MiniMarket</span>
      </nuxt-link>

      <v-spacer />

      <!-- Navigation -->
      <div class="d-none d-md-flex align-center">
        <v-btn text to="/" exact> Home </v-btn>

        <v-btn text to="/products"> Products </v-btn>
      </div>

      <!-- Shopping Cart -->
      <v-btn icon to="/cart" class="ml-2" aria-label="Shopping cart">
        <v-badge :content="cartCount" :value="cartCount > 0" color="error" overlap>
          <v-icon>mdi-cart-outline</v-icon>
        </v-badge>
      </v-btn>

      <!-- Authentication -->
      <client-only>
        <div class="auth-section ml-3">
          <!-- Guest -->
          <v-btn
            v-if="!isAuthenticated"
            color="primary"
            depressed
            rounded
            class="auth-login-btn"
            to="/login"
          >
            <v-icon left small> mdi-login </v-icon>

            Login
          </v-btn>

          <!-- Profile Dropdown -->
          <v-menu
            v-else
            open-on-hover
            open-on-click
            offset-y
            bottom
            left
            :open-delay="100"
            :close-delay="200"
            min-width="280"
            content-class="profile-dropdown"
          >
            <template #activator="{ on, attrs }">
              <button
                type="button"
                class="profile-trigger"
                aria-label="Account menu"
                v-bind="attrs"
                v-on="on"
              >
                <v-avatar size="38" color="primary lighten-5">
                  <v-icon color="primary"> mdi-account-outline </v-icon>
                </v-avatar>

                <div class="user-details">
                  <span class="user-label"> Welcome back </span>

                  <span class="user-email">
                    {{ displayName }}
                  </span>
                </div>

                <v-icon small color="grey"> mdi-chevron-down </v-icon>
              </button>
            </template>

            <v-card flat>
              <!-- Profile Header -->
              <div class="profile-menu-header">
                <v-avatar size="48" color="primary lighten-5" class="mb-3">
                  <v-icon color="primary" size="28"> mdi-account-outline </v-icon>
                </v-avatar>

                <div class="profile-name">
                  {{ displayName }}
                </div>

                <div class="profile-email">
                  {{ username }}
                </div>

                <v-chip small outlined :color="isAdmin ? 'primary' : 'grey'" class="mt-3">
                  <v-icon left small>
                    {{ isAdmin ? 'mdi-shield-account-outline' : 'mdi-account-outline' }}
                  </v-icon>

                  {{ isAdmin ? 'Administrator' : 'Customer' }}
                </v-chip>
              </div>

              <v-divider />

              <!-- Profile Actions -->
              <v-list dense nav class="pa-2">
                <v-list-item v-if="isAdmin" to="/admin" color="primary" class="profile-menu-item">
                  <v-list-item-icon>
                    <v-icon color="primary"> mdi-view-dashboard-outline </v-icon>
                  </v-list-item-icon>

                  <v-list-item-title> Admin Panel </v-list-item-title>

                  <v-icon small color="grey"> mdi-chevron-right </v-icon>
                </v-list-item>
              </v-list>

              <v-divider v-if="isAdmin" />

              <!-- Logout -->
              <v-list dense nav class="pa-2">
                <v-list-item class="profile-menu-item logout-item" @click="handleLogout">
                  <v-list-item-icon>
                    <v-icon color="error"> mdi-logout </v-icon>
                  </v-list-item-icon>

                  <v-list-item-title class="error--text"> Logout </v-list-item-title>
                </v-list-item>
              </v-list>
            </v-card>
          </v-menu>
        </div>
      </client-only>
    </v-app-bar>

    <!-- Mobile Navigation -->
    <v-navigation-drawer v-model="drawer" app temporary>
      <div class="pa-5">
        <nuxt-link to="/" class="brand">
          <v-icon color="primary" large> mdi-store </v-icon>

          <span>MiniMarket</span>
        </nuxt-link>
      </div>

      <v-divider />

      <v-list nav class="pa-3">
        <v-list-item to="/" exact>
          <v-list-item-icon>
            <v-icon>mdi-home-outline</v-icon>
          </v-list-item-icon>

          <v-list-item-title> Home </v-list-item-title>
        </v-list-item>

        <v-list-item to="/products">
          <v-list-item-icon>
            <v-icon>mdi-shopping-outline</v-icon>
          </v-list-item-icon>

          <v-list-item-title> Products </v-list-item-title>
        </v-list-item>

        <v-list-item to="/cart">
          <v-list-item-icon>
            <v-icon>mdi-cart-outline</v-icon>
          </v-list-item-icon>

          <v-list-item-title> Shopping Cart </v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Page Content -->
    <v-main>
      <nuxt />
    </v-main>

    <!-- Footer -->
    <v-footer color="grey lighten-4" padless>
      <v-col class="text-center py-5" cols="12">
        <span class="footer-text">
          © {{ new Date().getFullYear() }} MiniMarket. All rights reserved.
        </span>
      </v-col>
    </v-footer>
  </v-app>
</template>

<script>
export default {
  data() {
    return {
      drawer: false,
    }
  },

  computed: {
    cartCount() {
      return this.$store.getters.cartCount
    },

    isAuthenticated() {
      return this.$store.getters.isAuthenticated
    },

    isAdmin() {
      return this.$store.getters.isAdmin
    },

    user() {
      return this.$store.state.user || {}
    },
    displayName() {
      const fullName = [this.user.first_name, this.user.last_name].filter(Boolean).join(' ')

      return fullName || this.user.username || 'User'
    },
  },

  methods: {
    async handleLogout() {
      try {
        await this.$store.dispatch('logout')
      } catch {
        // Local authentication has already been cleared.
      } finally {
        if (this.$route.path !== '/') {
          await this.$router.replace('/')
        }
      }
    },
  },
}
</script>

<style scoped>
/* Brand */

.brand {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #222;
  font-size: 20px;
  font-weight: 700;
  text-decoration: none;
  white-space: nowrap;
}

/* Authentication */

.auth-section {
  display: flex;
  align-items: center;
}

.auth-login-btn {
  text-transform: none;
  letter-spacing: 0.3px;
  font-weight: 600;
  transition: all 0.2s ease;
}

.auth-login-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(25, 118, 210, 0.2);
}

/* Profile Trigger */

.profile-trigger {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 5px 12px 5px 5px;
  background-color: #f5f7fb;
  border: 1px solid #e8edf5;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.2s ease;
}

.profile-trigger:hover {
  background-color: #eff6ff;
  border-color: #bfdbfe;
}

.profile-trigger:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 3px;
}

.user-details {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  line-height: 1.4;
}

.user-label {
  font-size: 11px;
  color: #78909c;
  font-weight: 500;
}

.user-email {
  font-size: 12px;
  color: #263238;
  font-weight: 700;
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

/* Profile Dropdown */

.profile-menu-header {
  padding: 24px 20px 20px;
  background-color: #f8fafc;
}

.profile-name {
  font-size: 16px;
  font-weight: 700;
  color: #1e293b;
  overflow-wrap: anywhere;
}

.profile-email {
  margin-top: 4px;
  font-size: 13px;
  color: #64748b;
  overflow-wrap: anywhere;
}

.profile-menu-item {
  min-height: 46px;
  border-radius: 10px;
  transition: background-color 0.2s ease;
}

.profile-menu-item:hover {
  background-color: #eff6ff;
}

.profile-menu-item .v-list-item__title {
  font-size: 14px;
  font-weight: 500;
}

.logout-item:hover {
  background-color: #fef2f2;
}

/* Footer */

.footer-text {
  font-size: 13px;
  color: #64748b;
}

/* Responsive */

@media (max-width: 600px) {
  .brand {
    font-size: 17px;
    gap: 4px;
  }

  .auth-section {
    margin-left: 4px !important;
  }

  .profile-trigger {
    gap: 5px;
    padding: 4px 8px 4px 4px;
  }

  .profile-trigger .user-details {
    display: none;
  }
}
</style>

<style>
.profile-dropdown {
  border: 1px solid #e8edf5;
  border-radius: 16px !important;
  box-shadow: 0 12px 32px rgba(15, 23, 42, 0.12) !important;
}
</style>
