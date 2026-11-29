<template>
  <div>
    <section class="hero">
      <v-container>
        <v-row align="center" class="hero-row">
          <v-col cols="12" md="6">
            <div class="hero-content">
              <h1>
                Find Your Next
                <span>Favorite Thing.</span>
              </h1>

              <p>
                Discover amazing products, explore new styles, and enjoy a
                better shopping experience.
              </p>

              <v-btn color="primary" large to="/products">
                Shop Now
                <v-icon right>mdi-arrow-right</v-icon>
              </v-btn>
            </div>
          </v-col>

          <v-col cols="12" md="6">
            <div class="hero-visual">
              <div class="hero-circle"></div>

              <div class="hero-product">
                <v-icon size="150" color="primary"> mdi-shopping </v-icon>
              </div>

              <div class="floating-card card-top">
                <v-icon color="primary">mdi-shopping-outline</v-icon>
                <span>Smart Shopping</span>
              </div>

              <div class="floating-card card-bottom">
                <v-icon color="success">mdi-heart-outline</v-icon>
                <span>Made for you</span>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>
  </div>
</template>

<script>
export default {
  data() {
    return {
      categories: [
        {
          title: 'Electronics',
          description: 'Tech for everyday life',
          icon: 'mdi-headphones',
          color: '#26865B',
          background: '#E8F5ED',
        },
        {
          title: 'Fashion',
          description: 'Style your own way',
          icon: 'mdi-tshirt-crew-outline',
          color: '#8B6BB1',
          background: '#F1EBF8',
        },
        {
          title: 'Home & Living',
          description: 'Make yourself at home',
          icon: 'mdi-home-outline',
          color: '#D18B43',
          background: '#FBF1E5',
        },
        {
          title: 'Accessories',
          description: 'The perfect finishing touch',
          icon: 'mdi-watch',
          color: '#4685B5',
          background: '#EAF2F9',
        },
      ],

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

  head() {
    return {
      title: 'MiniMarket | Discover Your Next Favorite Thing',
      meta: [
        {
          hid: 'description',
          name: 'description',
          content:
            'Discover amazing products and enjoy a better shopping experience at MiniMarket.',
        },
      ],
    }
  },
}
</script>

<style scoped>
/* Hero Section */
.hero {
  background: linear-gradient(120deg, #f0f8f3 0%, #f8fbf8 100%);
}

.hero-row {
  min-height: 540px;
  padding-top: 40px;
  padding-bottom: 40px;
}

.hero-content {
  padding: 20px 0;
}

.hero-content h1 {
  max-width: 600px;
  color: #202b25;
  font-size: 58px;
  line-height: 1.15;
  font-weight: 800;
  letter-spacing: -2px;
}

.hero-content h1 span {
  display: block;
  color: #2f9e6b;
}

.hero-content p {
  max-width: 470px;
  margin-top: 22px;
  color: #64748b;
  font-size: 17px;
  line-height: 1.8;
}

.hero-visual {
  position: relative;
  min-height: 390px;
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Large background circle */

.hero-circle {
  width: clamp(14rem, 28vw, 20.625rem);
  aspect-ratio: 1;
  border-radius: 50%;
}
.hero-circle {
  position: absolute;
  width: clamp(14rem, 28vw, 20.625rem);
  aspect-ratio: 1;
  border-radius: 50%;
  border-radius: 50%;
  background: #dcefe3;
}

/* Main product card */

.hero-product {
  position: relative;
  z-index: 1;
  width: 270px;
  height: 270px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 35px;
  background: rgba(255, 255, 255, 0.85);
  box-shadow: 0 25px 60px rgba(37, 91, 60, 0.1);
  transform: rotate(-6deg);
}

/* Floating cards */

.floating-card {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 9px;
  padding: 13px 17px;
  border-radius: 12px;
  background: #ffffff;
  box-shadow: 0 10px 35px rgba(0, 0, 0, 0.08);
  color: #334155;
  font-size: 13px;
  font-weight: 700;
}

.card-top {
  top: 55px;
  right: 0;
}

.card-bottom {
  bottom: 55px;
  left: 0;
}
</style>
