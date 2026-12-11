<template>
  <v-img
    :src="hasImage ? src : undefined"
    :alt="alt"
    :height="height"
    :aspect-ratio="aspectRatio"
    :contain="contain"
    class="product-image"
    @error="handleImageError"
  >
    <div v-if="!hasImage" class="product-image-placeholder">
      <v-icon size="56" color="primary"> mdi-shopping-outline </v-icon>

      <span class="product-image-brand"> MiniMarket </span>
    </div>
  </v-img>
</template>

<script>
export default {
  props: {
    src: {
      type: String,
      default: null,
    },

    alt: {
      type: String,
      default: '',
    },

    height: {
      type: [String, Number],
      default: undefined,
    },

    aspectRatio: {
      type: [String, Number],
      default: undefined,
    },

    contain: {
      type: Boolean,
      default: true,
    },
  },

  data() {
    return {
      image_failed: false,
    }
  },

  computed: {
    hasImage() {
      return Boolean(this.src) && !this.image_failed
    },
  },

  watch: {
    src() {
      this.image_failed = false
    },
  },

  methods: {
    handleImageError() {
      this.image_failed = true
    },
  },
}
</script>

<style scoped>
.product-image {
  background-color: #f5f6f8;
}

.product-image-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.product-image-brand {
  font-size: 18px;
  font-weight: 700;
  letter-spacing: 1px;
  color: #64748b;
}
</style>
