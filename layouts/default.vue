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

      <v-btn color="primary" outlined to="/login"> Login </v-btn>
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
</style>
