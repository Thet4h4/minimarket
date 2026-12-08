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
              id="login-email"
              v-model="email"
              label="Email"
              type="email"
              autocomplete="email"
              prepend-inner-icon="mdi-email-outline"
              :rules="emailRules"
              :disabled="loading"
              required
            />

            <BaseInput
              id="login-password"
              v-model="password"
              label="Password"
              :type="showPassword ? 'text' : 'password'"
              autocomplete="current-password"
              prepend-inner-icon="mdi-lock-outline"
              :append-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
              :rules="passwordRules"
              :disabled="loading"
              required
              @click:append="showPassword = !showPassword"
            />

            <v-alert v-if="errorMessage" type="error" dense text class="mt-2">
              {{ errorMessage }}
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
    const rules = this.$rules()

    return {
      email: '',
      password: '',
      showPassword: false,
      loading: false,

      emailRules: rules
        .filter((item) => ['required', 'email'].includes(item.name))
        .map((item) => item.rule),

      passwordRules: rules
        .filter((item) => ['required', 'password'].includes(item.name))
        .map((item) => item.rule),
    }
  },

  methods: {
    async handleLogin() {
      const isValid = this.$refs.loginForm.validate()

      if (!isValid) return

      this.loading = true
      this.errorMessage = ''

      try {
        await this.$store.dispatch('login', {
          email: this.email,
          password: this.password,
        })

        this.$router.push('/')
      } catch (error) {
        this.errorMessage = error.response?.data?.message || 'Email or password is incorrect.'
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
