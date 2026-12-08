<template>
  <v-card class="pa-6" outlined>
    <h1 class="text-h5 font-weight-bold mb-2">Create an account</h1>

    <p class="grey--text mb-6">Join MiniMarket and start shopping</p>

    <v-form ref="form" @submit.prevent="handleRegister">
      <h2 class="text-subtitle-1 font-weight-bold mb-4">Personal Information</h2>

      <v-row>
        <v-col cols="12" sm="6">
          <BaseInput
            id="register-first-name"
            v-model="form.firstName"
            label="First name"
            autocomplete="given-name"
            :rules="[rules.required]"
            required
            dense
          />
        </v-col>

        <v-col cols="12" sm="6">
          <BaseInput
            id="register-last-name"
            v-model="form.lastName"
            label="Last name"
            autocomplete="family-name"
            :rules="[rules.required]"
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
            :rules="[rules.required]"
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
            :rules="[rules.required, rules.username]"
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
            :rules="[rules.required, rules.email]"
            required
            dense
          />
        </v-col>

        <v-col cols="12" sm="6">
          <BaseInput
            id="register-password"
            v-model="form.password"
            label="Password"
            :type="showPassword ? 'text' : 'password'"
            :append-icon="showPassword ? 'mdi-eye-off' : 'mdi-eye'"
            autocomplete="new-password"
            :rules="[rules.required, rules.password]"
            required
            dense
            @click:append="showPassword = !showPassword"
          />
        </v-col>

        <v-col cols="12" sm="6">
          <BaseInput
            id="register-confirm-password"
            v-model="form.confirmPassword"
            label="Confirm password"
            :type="showConfirmPassword ? 'text' : 'password'"
            :append-icon="showConfirmPassword ? 'mdi-eye-off' : 'mdi-eye'"
            autocomplete="new-password"
            :rules="[rules.required]"
            required
            dense
            @click:append="showConfirmPassword = !showConfirmPassword"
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
            :rules="[rules.required]"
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
            :rules="[rules.required]"
            required
            dense
          />
        </v-col>

        <v-col cols="12" sm="6">
          <BaseInput
            id="register-building-number"
            v-model="form.address.number"
            label="Building number"
            :rules="[rules.required]"
            required
            dense
          />
        </v-col>

        <v-col cols="12" sm="6">
          <BaseInput
            id="register-postal-code"
            v-model="form.address.postalCode"
            label="Postal code"
            autocomplete="postal-code"
            inputmode="numeric"
            :rules="[rules.required]"
            required
            dense
          />
        </v-col>
      </v-row>

      <v-btn type="submit" color="primary" block large class="mt-4"> Create account </v-btn>

      <div class="text-center mt-4">
        Already have an account?
        <NuxtLink to="/login">Sign in</NuxtLink>
      </div>
    </v-form>
  </v-card>
</template>

<script>
export default {
  name: 'RegisterForm',

  data() {
    const rules = this.$rules()

    return {
      form: {
        firstName: '',
        lastName: '',
        phone: '',
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        address: {
          city: null,
          street: '',
          number: '',
          postalCode: '',
        },
      },

      showPassword: false,
      showConfirmPassword: false,

      cities: ['Tehran', 'Mashhad', 'Isfahan', 'Shiraz', 'Tabriz', 'Karaj', 'Rasht', 'Yazd'],

      requiredRules: rules.filter((item) => item.name === 'required').map((item) => item.rule),

      emailRules: rules
        .filter((item) => ['required', 'email'].includes(item.name))
        .map((item) => item.rule),

      phoneRules: rules
        .filter((item) => ['required', 'phone'].includes(item.name))
        .map((item) => item.rule),

      usernameRules: rules
        .filter((item) => ['required', 'username'].includes(item.name))
        .map((item) => item.rule),

      passwordRules: rules
        .filter((item) => ['required', 'password'].includes(item.name))
        .map((item) => item.rule),

      postalCodeRules: rules
        .filter((item) => ['required', 'postalCode'].includes(item.name))
        .map((item) => item.rule),
    }
  },

  methods: {
    handleRegister() {
      const isValid = this.$refs.form.validate()

      if (!isValid) return

      console.log('Registration form is valid')
    },
  },

  computed: {
    confirmPasswordRules() {
      const passwordMatch = this.$rules().find((item) => item.name === 'passwordMatch').rule

      return [...this.requiredRules, passwordMatch(this.form.password)]
    },
  },
}
</script>
