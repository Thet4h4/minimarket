<template>
  <v-container class="login-page" fluid>
    <v-row justify="center" align="center">
      <v-col cols="12" sm="9" md="6" lg="4">
        <v-card class="pa-6" rounded="lg" elevation="2">
          <div class="text-center mb-6">
            <v-icon color="primary" size="48"> mdi-account-circle-outline </v-icon>

            <h1 class="text-h5 font-weight-bold mt-3">Welcome Back</h1>

            <p class="grey--text mt-2">Login to your MiniMarket account</p>
          </div>

          <v-form ref="loginForm" @submit.prevent="handleLogin">
            <BaseInput
              id="login-username"
              v-model="username"
              label="Phone number"
              type="tel"
              inputmode="numeric"
              autocomplete="username"
              placeholder="09123456789"
              prepend-inner-icon="mdi-cellphone"
              rules="phone"
              maxlength="11"
              :disabled="loading"
              required
            />
            <BaseInput
              id="login-password"
              v-model="password"
              label="Password"
              :type="show_password ? 'text' : 'password'"
              autocomplete="current-password"
              prepend-inner-icon="mdi-lock-outline"
              :append-icon="show_password ? 'mdi-eye-off' : 'mdi-eye'"
              rules="required"
              :disabled="loading"
              required
              @click:append="show_password = !show_password"
            />

            <v-alert v-if="error_message" type="error" dense text class="mt-2">
              {{ error_message }}
            </v-alert>

            <v-btn
              type="submit"
              color="primary"
              block
              large
              :loading="loading"
              :disabled="loading"
              class="mt-4"
            >
              Login
            </v-btn>
          </v-form>

          <div class="text-center mt-6">
            <span class="grey--text"> Don't have an account? </span>

            <nuxt-link to="/register"> Register </nuxt-link>
          </div>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
export default {
  name: 'LoginForm',

  data() {
    return {
      username: '',
      password: '',
      show_password: false,
      loading: false,
      error_message: '',
    }
  },

  methods: {
    async handleLogin() {
      if (this.loading) return

      const isValid = this.$refs.loginForm.validate()

      if (!isValid) return

      this.loading = true
      this.error_message = ''

      try {
        await this.$store.dispatch('login', {
          username: this.username.trim(),
          password: this.password,
        })

        this.$router.push('/')
      } catch (error) {
        this.error_message = error.response?.data?.message || error.message || 'Login failed.'
      } finally {
        this.loading = false
      }
    },
  },
}
</script>

<style scoped>
.login-page {
  min-height: calc(100vh - 64px);
  display: flex;
  align-items: center;
  background: #f8fafc;
}
</style>
