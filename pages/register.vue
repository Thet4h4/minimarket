<template>
  <v-container class="py-10">
    <v-row justify="center">
      <v-col cols="12" sm="10" md="8" lg="6">
        <RegisterForm />
      </v-col>
    </v-row>
  </v-container>
</template>

<script>
import RegisterForm from '~/components/Auth/RegisterForm.vue'
export default {
  name: 'Register',
  components: {
    RegisterForm,
  },
  head() {
    return {
      title: 'Register',
    }
  },
}
</script>
