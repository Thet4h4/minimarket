<template>
  <v-container class="coming-soon">
    <v-icon size="72" color="primary"> mdi-tools </v-icon>

    <h1>Coming Soon!</h1>

    <p>
      This feature is currently under development. We're working hard to make it
      available soon.
    </p>

    <v-btn color="primary" to="/" nuxt> Back to Home </v-btn>
  </v-container>
</template>

<style scoped>
.coming-soon {
  min-height: 70vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 1rem;
  padding: 2rem;
}

h1 {
  color: #172554;
  font-size: clamp(2rem, 5vw, 3rem);
}

p {
  max-width: 32rem;
  color: #64748b;
  line-height: 1.8;
}
</style>
