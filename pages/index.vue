<template>
  <div>
    <section class="hero">
      <v-container>
        <v-row align="center" class="hero-row">
          <v-col cols="12" md="7">
            <div class="hero-content">
              <div class="hero-label">Welcome to MiniMarket</div>

              <h1>
                Discover Your
                <span>Next Favorite</span>
                Thing.
              </h1>

              <p>
                Explore quality products, great prices, and a better shopping
                experience.
              </p>

              <v-btn color="primary" large to="/products" class="mt-4">
                Explore Products
                <v-icon right>mdi-arrow-right</v-icon>
              </v-btn>
            </div>
          </v-col>

          <v-col cols="12" md="5">
            <div class="hero-image">
              <v-icon size="150" color="primary"> mdi-shopping </v-icon>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <v-container class="py-12">
      <div class="section-heading">
        <div>
          <h2>Shop with Confidence</h2>
          <p>Everything you need, all in one place.</p>
        </div>
      </div>

      <v-row>
        <v-col
          v-for="feature in features"
          :key="feature.title"
          cols="12"
          sm="4"
        >
          <v-card flat outlined class="feature-card pa-5">
            <v-icon color="primary" size="36">
              {{ feature.icon }}
            </v-icon>

            <h3 class="mt-4">{{ feature.title }}</h3>
            <p class="mb-0 mt-2 grey--text">
              {{ feature.description }}
            </p>
          </v-card>
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script>
export default {
  data() {
    return {
      features: [
        {
          title: 'Quality Products',
          description: 'Carefully selected products for everyday life.',
          icon: 'mdi-check-decagram-outline',
        },
        {
          title: 'Secure Shopping',
          description: 'A simple and reliable shopping experience.',
          icon: 'mdi-shield-check-outline',
        },
        {
          title: 'Easy Experience',
          description: 'Find what you need without the hassle.',
          icon: 'mdi-truck-fast-outline',
        },
      ],
    }
  },
}
</script>

<style scoped>
.hero {
  background: #f0f8f3;
}

.hero-row {
  min-height: 480px;
}

.hero-label {
  color: #2f9e6b;
  font-weight: 700;
  margin-bottom: 16px;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.hero-content h1 {
  font-size: 48px;
  line-height: 1.15;
  font-weight: 800;
  color: #202b25;
}

.hero-content h1 span {
  color: #2f9e6b;
}

.hero-content p {
  color: #64748b;
  font-size: 17px;
  max-width: 470px;
  margin-top: 20px;
}

.hero-image {
  min-height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #dcefe3;
  border-radius: 24px;
}

.section-heading {
  margin-bottom: 28px;
}

.section-heading h2 {
  font-size: 28px;
  font-weight: 800;
}

.section-heading p {
  color: #64748b;
  margin-top: 8px;
}

.feature-card {
  height: 100%;
  border-radius: 14px;
}

@media (max-width: 600px) {
  .hero-row {
    padding-top: 40px;
    padding-bottom: 40px;
  }

  .hero-content h1 {
    font-size: 36px;
  }

  .hero-image {
    min-height: 220px;
  }
}
</style>
