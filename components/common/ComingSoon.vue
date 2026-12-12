<template>
  <v-container class="coming-soon">
    <div class="feature-icon">
      <v-icon color="primary" size="54">
        {{ icon }}
      </v-icon>
    </div>

    <v-chip small outlined color="primary" class="mt-2">
      <v-icon left small> mdi-hammer-wrench </v-icon>

      Under Development
    </v-chip>

    <h1>{{ title }}</h1>

    <p>{{ description }}</p>

    <v-btn color="primary" depressed large :to="backTo">
      <v-icon left small> mdi-arrow-left </v-icon>

      {{ backLabel }}
    </v-btn>
  </v-container>
</template>

<script>
export default {
  name: 'ComingSoon',

  props: {
    title: {
      type: String,
      default: 'Coming Soon!',
    },

    description: {
      type: String,
      default: 'This feature is currently under development.',
    },

    icon: {
      type: String,
      default: 'mdi-tools',
    },

    backTo: {
      type: String,
      default: '/',
    },

    backLabel: {
      type: String,
      default: 'Back to Home',
    },
  },
}
</script>

<style scoped>
.coming-soon {
  min-height: 70vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 18px;
  padding: 32px;
}

.feature-icon {
  width: 110px;
  height: 110px;
  border-radius: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #e8f5ee;
  border: 1px solid #cce8d8;
}

h1 {
  color: #1e293b;
  font-size: clamp(26px, 4vw, 40px);
  font-weight: 700;
  letter-spacing: -1px;
}

p {
  max-width: 440px;
  color: #64748b;
  line-height: 1.8;
  font-size: 14px;
}
</style>
