<template>
  <v-container class="py-10">
    <h1 class="text-h4 font-weight-bold mb-2">Shopping Cart</h1>

    <p class="grey--text mb-8">Review your selected products.</p>

    <v-row v-if="cart.length">
      <v-col cols="12" md="8">
        <v-card v-for="item in cart" :key="item.id" outlined class="mb-4 pa-4">
          <v-row align="center">
            <v-col cols="4" sm="3">
              <v-img
                :src="item.thumbnail"
                aspect-ratio="1"
                contain
                class="cart-image"
              />
            </v-col>

            <v-col cols="8" sm="9">
              <div class="d-flex justify-space-between">
                <div>
                  <h3 class="font-weight-bold">
                    {{ item.title }}
                  </h3>

                  <div class="primary--text font-weight-bold mt-2">
                    ${{ Number(item.price).toFixed(2) }}
                  </div>
                </div>

                <v-btn icon color="error" @click="removeItem(item.id)">
                  <v-icon>mdi-delete-outline</v-icon>
                </v-btn>
              </div>

              <div class="d-flex align-center mt-4">
                <v-btn
                  icon
                  small
                  outlined
                  :disabled="item.quantity <= 1"
                  @click="changeQuantity(item, -1)"
                >
                  <v-icon small>mdi-minus</v-icon>
                </v-btn>

                <span class="mx-4 font-weight-bold">
                  {{ item.quantity }}
                </span>

                <v-btn
                  icon
                  small
                  outlined
                  :disabled="item.quantity >= item.stock"
                  @click="changeQuantity(item, 1)"
                >
                  <v-icon small>mdi-plus</v-icon>
                </v-btn>

                <v-spacer />

                <strong>
                  ${{ (item.price * item.quantity).toFixed(2) }}
                </strong>
              </div>
            </v-col>
          </v-row>
        </v-card>

        <v-btn text color="error" @click="clearCart">
          <v-icon left>mdi-delete-sweep-outline</v-icon>
          Clear Cart
        </v-btn>
      </v-col>

      <v-col cols="12" md="4">
        <v-card outlined class="pa-5">
          <h2 class="text-h6 font-weight-bold mb-5">Order Summary</h2>

          <div class="d-flex justify-space-between mb-4">
            <span>Items ({{ cartCount }})</span>
            <strong>${{ cartTotal.toFixed(2) }}</strong>
          </div>

          <v-divider class="mb-4" />

          <div class="d-flex justify-space-between mb-5">
            <strong>Total</strong>
            <strong class="primary--text text-h6">
              ${{ cartTotal.toFixed(2) }}
            </strong>
          </div>

          <v-btn block color="primary" large disabled>
            Checkout (Coming Soon)
          </v-btn>

          <v-btn block text to="/products" class="mt-2">
            Continue Shopping
          </v-btn>
        </v-card>
      </v-col>
    </v-row>

    <v-card v-else outlined class="pa-10 text-center">
      <v-icon size="70" color="grey lighten-1"> mdi-cart-outline </v-icon>

      <h2 class="text-h5 mt-5">Your cart is empty</h2>

      <p class="grey--text mt-2">You haven't added any products yet.</p>

      <v-btn color="primary" to="/products" class="mt-4">
        Explore Products
      </v-btn>
    </v-card>
  </v-container>
</template>

<script>
export default {
  computed: {
    cart() {
      return this.$store.state.cart
    },

    cartCount() {
      return this.$store.getters.cartCount
    },

    cartTotal() {
      return this.$store.getters.cartTotal
    },
  },

  methods: {
    changeQuantity(item, amount) {
      this.$store.dispatch('updateQuantity', {
        id: item.id,
        quantity: item.quantity + amount,
      })
    },

    removeItem(id) {
      this.$store.dispatch('removeFromCart', id)
    },

    clearCart() {
      this.$store.dispatch('clearCart')
    },
  },
}
</script>

<style scoped>
.cart-image {
  background: #f7f8fa;
  border-radius: 12px;
}
</style>
