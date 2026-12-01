<template>
  <v-app>
    <v-app-bar app height="64" color="white" elevation="1">
      <v-app-bar-nav-icon class="d-md-none" @click="drawer = !drawer" />

      <nuxt-link to="/" class="brand">
        <v-icon color="primary" large>mdi-store</v-icon>
        <span>MiniMarket</span>
      </nuxt-link>

      <v-spacer />

      <div class="d-none d-md-flex align-center">
        <v-btn text to="/">Home</v-btn>
        <v-btn text to="/products">Products</v-btn>
      </div>

      <v-btn icon to="/cart" class="ml-2">
        <v-badge
          :content="cartCount"
          :value="cartCount > 0"
          color="error"
          overlap
        >
          <v-icon>mdi-cart-outline</v-icon>
        </v-badge>
      </v-btn>

      <!-- Guest -->
      <v-btn
        v-if="!isAuthenticated"
        color="primary"
        depressed
        rounded
        class="auth-login-btn ml-3"
        to="/login"
      >
        <v-icon left small>mdi-login</v-icon>
        Login
      </v-btn>

      <!-- Authenticated User -->
      <div v-else class="user-section ml-3">
        <div class="user-info">
          <v-avatar size="36" color="primary lighten-5">
            <v-icon color="primary">mdi-account</v-icon>
          </v-avatar>

          <div class="user-details">
            <span class="user-name">Welcome back</span>
            <span class="user-email">{{ user.email }}</span>
          </div>
        </div>

        <v-btn
          color="error"
          outlined
          rounded
          small
          class="logout-btn"
          @click="handleLogout"
        >
          <v-icon left small>mdi-logout</v-icon>
          Logout
        </v-btn>
      </div>
    </v-app-bar>

    <v-navigation-drawer v-model="drawer" app temporary>
      <v-list nav>
        <v-list-item to="/">
          <v-list-item-icon>
            <v-icon>mdi-home-outline</v-icon>
          </v-list-item-icon>
          <v-list-item-title>Home</v-list-item-title>
        </v-list-item>

        <v-list-item to="/products">
          <v-list-item-icon>
            <v-icon>mdi-shopping-outline</v-icon>
          </v-list-item-icon>
          <v-list-item-title>Products</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <v-main>
      <nuxt />
    </v-main>

    <v-footer color="grey lighten-4" padless>
      <v-col class="text-center py-5" cols="12">
        © {{ new Date().getFullYear() }} MiniMarket. All rights reserved.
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

    user() {
      return this.$store.state.user
    },
  },

  methods: {
    handleLogout() {
      this.$store.dispatch('logout')
    },
  },
}
</script>

<style scoped>
.brand {
  display: flex;
  align-items: center;
  gap: 8px;
  color: #222;
  font-size: 20px;
  font-weight: 700;
  text-decoration: none;
}

/* Login Button */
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

/* User Section */
.user-section {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 5px 12px 5px 6px;
  background: #f5f7fb;
  border: 1px solid #e8edf5;
  border-radius: 30px;
}

.user-details {
  display: flex;
  flex-direction: column;
  line-height: 1.3;
}

.user-name {
  font-size: 11px;
  color: #78909c;
  font-weight: 500;
}

.user-email {
  font-size: 12px;
  color: #263238;
  font-weight: 700;
}

.logout-btn {
  text-transform: none;
  letter-spacing: 0.2px;
  font-weight: 600;
  transition: all 0.2s ease;
}

.logout-btn:hover {
  background: #ffebee;
  transform: translateY(-2px);
}

@media (max-width: 600px) {
  .user-section {
    gap: 6px;
    margin-left: 4px !important;
  }

  .user-info {
    padding-right: 8px;
    gap: 5px;
  }

  .user-email {
    max-width: 90px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .logout-btn {
    padding: 0 8px !important;
  }
}
</style>
