<template>
  <div class="home-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <v-container>
        <v-row align="center">
          <v-col cols="12" md="6">
            <div class="hero-content">
              <span class="hero-label"> Welcome to MiniMarket </span>

              <h1 class="hero-title">
                Discover Your Next
                <span>Favorite Thing.</span>
              </h1>

              <p class="hero-description">
                Explore amazing products and enjoy a simple and convenient shopping experience.
              </p>

              <div class="hero-actions">
                <v-btn color="primary" large depressed> Shop Now </v-btn>

                <v-btn text large> Explore Categories </v-btn>
              </div>
            </div>
          </v-col>

          <v-col cols="12" md="6">
            <div class="hero-visual">
              <div class="hero-circle"></div>

              <div class="hero-product">
                <v-icon size="150" color="primary"> mdi-shopping </v-icon>
              </div>

              <div class="floating-card card-top">
                <v-icon color="primary"> mdi-shopping-outline </v-icon>
                <span>Smart Shopping</span>
              </div>

              <div class="floating-card card-bottom">
                <v-icon color="success"> mdi-heart-outline </v-icon>
                <span>Made for you</span>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Categories Section -->
    <section class="categories-section">
      <v-container>
        <div class="section-heading">
          <div>
            <span class="section-label">EXPLORE</span>
            <h2>Shop by Category</h2>
            <p>Find exactly what you are looking for.</p>
          </div>

          <nuxt-link to="/coming-soon" outlined class="view-all-link">
            View All Categories
            <v-icon small>mdi-arrow-right</v-icon>
          </nuxt-link>
        </div>

        <div class="categories-grid">
          <nuxt-link class="category-card" to="/coming-soon">
            <div class="category-icon electronics">
              <v-icon size="36">mdi-laptop</v-icon>
            </div>
            <h3>Electronics</h3>
            <p>Discover modern technology</p>
          </nuxt-link>

          <nuxt-link class="category-card" to="/coming-soon">
            <div class="category-icon fashion">
              <v-icon size="36">mdi-tshirt-crew-outline</v-icon>
            </div>
            <h3>Fashion</h3>
            <p>Style for every day</p>
          </nuxt-link>

          <nuxt-link class="category-card" to="/coming-soon">
            <div class="category-icon accessories">
              <v-icon size="36">mdi-watch</v-icon>
            </div>
            <h3>Accessories</h3>
            <p>Complete your look</p>
          </nuxt-link>

          <nuxt-link class="category-card" to="/coming-soon">
            <div class="category-icon home">
              <v-icon size="36">mdi-home-outline</v-icon>
            </div>
            <h3>Home & Living</h3>
            <p>Make your space better</p>
          </nuxt-link>
        </div>
      </v-container>
    </section>

    <!-- Featured Products Section -->
    <section class="featured-section">
      <v-container>
        <div class="section-heading">
          <div>
            <span class="section-label">OUR COLLECTION</span>
            <h2>Featured Products</h2>
            <p>Explore some of our favorite products.</p>
          </div>

          <nuxt-link to="/products" class="view-all-link">
            View All
            <v-icon small>mdi-arrow-right</v-icon>
          </nuxt-link>
        </div>

        <v-alert v-if="error_message" type="error" text>
          {{ error_message }}
        </v-alert>
        <div v-else-if="featuredProducts.length" class="products-grid">
          <ProductCard v-for="product in featuredProducts" :key="product.id" :product="product" />
        </div>

        <div v-else class="empty-products">No products available right now.</div>
      </v-container>
    </section>
  </div>
</template>

<script>
import { getProductPage } from '@/api/products'

export default {
  async asyncData({ $api }) {
    try {
      const response = await getProductPage($api, {
        page: 1,
        limit: 4,
      })

      return {
        products: response.data,
        error_message: '',
      }
    } catch (error) {
      return {
        products: [],
        error_message: 'Failed to load products.',
      }
    }
  },

  computed: {
    featuredProducts() {
      return this.products.slice(0, 4)
    },
  },
}
</script>

<style scoped>
/* hero */
.home-page {
  background: #ffffff;
}

.hero-section {
  min-height: 100svh;
  display: flex;
  align-items: center;
  padding-block: clamp(2rem, 5vh, 4rem);
  background: #f8fafc;
  overflow: hidden;
}

.hero-content {
  width: 100%;
  max-width: 34.375rem;
  margin-inline: auto;
}

.hero-label {
  display: inline-block;
  padding: 0.5rem 1rem;
  border-radius: 2rem;
  background: #dcfce7;
  color: #15803d;
  font-size: 0.8125rem;
  font-weight: 700;
  letter-spacing: 0.03em;
}

.hero-title {
  margin-top: 1.5rem;
  color: #172554;
  font-size: clamp(2.2rem, 4.5vw, 3.5rem);
  font-weight: 800;
  line-height: 1.2;
}

.hero-title span {
  display: block;
  color: #0891b2;
}

.hero-description {
  width: 100%;
  max-width: 28.75rem;
  margin-top: 1.25rem;
  color: #64748b;
  font-size: clamp(0.9rem, 1.2vw, 1rem);
  line-height: 1.9;
}

.hero-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.875rem;
}

.hero-visual {
  position: relative;
  width: 100%;
  max-width: 34rem;
  min-height: clamp(20rem, 42vw, 34rem);
  margin-inline: auto;
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-circle {
  position: absolute;
  width: clamp(15rem, 30vw, 25rem);
  aspect-ratio: 1;
  border-radius: 50%;
  background: linear-gradient(135deg, #dcfce7, #cffafe);
}

.hero-product {
  position: relative;
  z-index: 1;
  width: clamp(11rem, 22vw, 18rem);
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 2rem;
  background: #ffffff;
  box-shadow: 0 1.5rem 4rem rgba(23, 37, 84, 0.12);
  transform: rotate(-6deg);
}

.floating-card {
  position: absolute;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 1rem 1.25rem;
  border: 1px solid #f1f5f9;
  border-radius: 1rem;
  background: #ffffff;
  box-shadow: 0 0.75rem 2rem rgba(23, 37, 84, 0.1);
  color: #172554;
  font-size: clamp(0.75rem, 1vw, 0.875rem);
  font-weight: 700;
  white-space: nowrap;
}

.card-top {
  top: 15%;
  right: 0;
}

.card-bottom {
  bottom: 15%;
  left: 0;
}

@media (max-width: 960px) {
  .hero-section {
    padding-block: 3.5rem;
  }

  .hero-content {
    max-width: 42rem;
  }

  .hero-visual {
    max-width: 30rem;
  }
}

@media (max-width: 600px) {
  .hero-section {
    min-height: calc(100vh - 56px);
    min-height: calc(100dvh - 56px);
  }

  .hero-content {
    text-align: center;
  }

  .hero-title {
    margin-top: 1.25rem;
    font-size: clamp(2rem, 8vw, 2.75rem);
  }

  .hero-description {
    margin-inline: auto;
  }

  .hero-actions {
    justify-content: center;
  }

  .hero-visual {
    min-height: 20rem;
    max-width: 25rem;
  }

  .hero-circle {
    width: clamp(13rem, 65vw, 19rem);
  }

  .hero-product {
    width: clamp(10rem, 45vw, 13rem);
  }

  .hero-product :deep(.v-icon) {
    font-size: clamp(5rem, 25vw, 7rem) !important;
  }

  .floating-card {
    padding: 0.75rem 0.875rem;
    gap: 0.5rem;
    font-size: 0.75rem;
  }

  .card-top {
    right: 0;
    top: 10%;
  }

  .card-bottom {
    left: 0;
    bottom: 10%;
  }
}

@media (max-width: 380px) {
  .hero-visual {
    min-height: 17rem;
  }

  .floating-card {
    padding: 0.625rem 0.75rem;
    gap: 0.375rem;
    font-size: 0.6875rem;
  }
}

.categories-section {
  padding-block: clamp(3.5rem, 7vw, 6rem);
}

.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 2rem;
  margin-bottom: 2rem;
}

.section-label {
  color: #0891b2;
  font-size: 0.75rem;
  font-weight: 800;
  letter-spacing: 0.12em;
}

.section-heading h2 {
  margin-top: 0.5rem;
  color: #172554;
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 800;
}

.section-heading p {
  margin-top: 0.5rem;
  color: #64748b;
}

.view-all-link {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  color: #0891b2;
  font-weight: 700;
  white-space: nowrap;
}

.categories-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 13rem), 1fr));
  gap: 1.25rem;
}

.category-card {
  min-width: 0;
  padding: 1.75rem 1.5rem;
  border: 1px solid #edf0f4;
  border-radius: 1.25rem;
  background: #ffffff;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease;
}

.category-card:hover {
  transform: translateY(-0.35rem);
  border-color: #a5f3fc;
  box-shadow: 0 1rem 2rem rgba(23, 37, 84, 0.07);
}

.category-icon {
  display: grid;
  place-items: center;
  width: 4rem;
  aspect-ratio: 1;
  margin-bottom: 1.25rem;
  border-radius: 1rem;
}

.category-icon.electronics {
  background: #dbeafe;
  color: #2563eb;
}

.category-icon.fashion {
  background: #fce7f3;
  color: #db2777;
}

.category-icon.accessories {
  background: #cffafe;
  color: #0891b2;
}

.category-icon.home {
  background: #dcfce7;
  color: #15803d;
}

.category-card h3 {
  color: #172554;
  font-size: 1.1rem;
  font-weight: 800;
}

.category-card p {
  margin-top: 0.4rem;
  color: #64748b;
  font-size: 0.875rem;
  line-height: 1.6;
}
.featured-section {
  padding-block: clamp(3.5rem, 7vw, 6rem);
  background: #ffffff;
}

.products-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
  gap: clamp(1rem, 2vw, 1.5rem);
}

.empty-products {
  padding-block: 3rem;
  color: #64748b;
  text-align: center;
}
</style>
