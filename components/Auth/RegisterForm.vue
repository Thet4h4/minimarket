<template>
  <v-card class="pa-6" outlined>
    <h1 class="text-h5 font-weight-bold mb-2">Create an account</h1>

    <p class="grey--text mb-6">Join MiniMarket and start shopping</p>

    <v-form ref="registerForm" @submit.prevent="handleRegister">
      <h2 class="text-subtitle-1 font-weight-bold mb-4">Personal Information</h2>

      <v-row>
        <v-col cols="12" sm="6">
          <BaseInput
            id="register-first-name"
            v-model="form.first_name"
            label="First name"
            autocomplete="given-name"
            rules="required"
            required
            dense
          />
        </v-col>

        <v-col cols="12" sm="6">
          <BaseInput
            id="register-last-name"
            v-model="form.last_name"
            label="Last name"
            autocomplete="family-name"
            rules="required"
            required
            dense
          />
        </v-col>

        <v-col cols="12">
          <BaseInput
            id="register-phone"
            v-model="form.phone"
            label="Phone number"
            type="tel"
            autocomplete="tel"
            rules="phone"
            required
            dense
          />
        </v-col>
      </v-row>

      <v-divider class="my-4" />

      <h2 class="text-subtitle-1 font-weight-bold mb-4">Account Information</h2>

      <v-row>
        <v-col cols="12" sm="6">
          <BaseInput
            id="register-username"
            v-model="form.username"
            label="Username"
            autocomplete="username"
            rules="username"
            required
            dense
          />
        </v-col>

        <v-col cols="12" sm="6">
          <BaseInput
            id="register-email"
            v-model="form.email"
            label="Email"
            type="email"
            autocomplete="email"
            rules="email"
            required
            dense
          />
        </v-col>

        <v-col cols="12" sm="6">
          <BaseInput
            id="register-password"
            v-model="form.password"
            label="Password"
            :type="show_password ? 'text' : 'password'"
            :append-icon="show_password ? 'mdi-eye-off' : 'mdi-eye'"
            autocomplete="new-password"
            rules="password"
            required
            dense
            @click:append="show_password = !show_password"
          />
        </v-col>

        <v-col cols="12" sm="6">
          <BaseInput
            id="register-confirm-password"
            v-model="form.confirm_password"
            label="Confirm password"
            :type="show_confirm_password ? 'text' : 'password'"
            :append-icon="show_confirm_password ? 'mdi-eye-off' : 'mdi-eye'"
            autocomplete="new-password"
            :rules="confirmPasswordRules"
            required
            dense
            @click:append="show_confirm_password = !show_confirm_password"
          />
        </v-col>
      </v-row>

      <v-divider class="my-4" />

      <h2 class="text-subtitle-1 font-weight-bold mb-4">Address Information</h2>

      <v-row>
        <v-col cols="12">
          <BaseAutoComplete
            id="register-city"
            v-model="form.address.city"
            label="City"
            placeholder="Select city"
            :items="cities"
            rules="required"
            required
            clearable
            dense
          />
        </v-col>

        <v-col cols="12">
          <BaseInput
            id="register-street"
            v-model="form.address.street"
            label="Street"
            rules="required"
            required
            dense
          />
        </v-col>

        <v-col cols="12" sm="6">
          <BaseInput
            id="register-building-number"
            v-model="form.address.number"
            label="Building number"
            rules="required"
            required
            dense
          />
        </v-col>

        <v-col cols="12" sm="6">
          <BaseInput
            id="register-postal-code"
            v-model="form.address.postal_code"
            label="Postal code"
            autocomplete="postal-code"
            inputmode="numeric"
            rules="postalCode"
            required
            dense
          />
        </v-col>
      </v-row>
      <v-alert v-if="error_message" type="error" dense text>
        {{ error_message }}
      </v-alert>
      <v-btn
        type="submit"
        color="primary"
        block
        large
        class="mt-4"
        :loading="loading"
        :disabled="loading"
      >
        Create account
      </v-btn>

      <div class="text-center mt-4">
        Already have an account?
        <NuxtLink to="/login">Sign in</NuxtLink>
      </div>
    </v-form>
  </v-card>
</template>

<script>
import { CITIES } from '@/constants/lookups'
export default {
  name: 'RegisterForm',

  data() {
    return {
      form: {
        first_name: '',
        last_name: '',
        phone: '',
        username: '',
        email: '',
        password: '',
        confirm_password: '',
        address: {
          city: null,
          street: '',
          number: '',
          postal_code: '',
        },
        loading: false,
        error_message: '',
      },

      show_password: false,
      show_confirm_password: false,
    }
  },
  computed: {
    cities() {
      return CITIES
    },
    confirmPasswordRules() {
      return [this.$rules.required, this.$rules.passwordMatch(this.form.password)]
    },
  },

  methods: {
    async handleRegister() {
      if (!this.$refs.registerForm.validate()) return

      this.loading = true
      this.error_message = ''

      try {
        await this.$store.dispatch('register', {
          name: `${this.form.first_name} ${this.form.last_name}`,
          email: this.form.email,
          password: this.form.password,
        })

        await this.$router.push('/login')
      } catch (error) {
        this.error_message = error.response?.data?.message || 'Registration failed.'
      } finally {
        this.loading = false
      }
    },
  },
}
</script>
