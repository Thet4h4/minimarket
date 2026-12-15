<template>
  <div class="product-image" :style="imageStyle">
    <v-img
      v-if="hasImage"
      :key="src"
      :src="src"
      :alt="alt"
      :contain="contain"
      class="product-image-content"
      @error="image_failed = true"
    />

    <div v-else class="product-placeholder">
      <v-icon size="52" color="#48765a"> mdi-shopping-outline </v-icon>

      <span class="placeholder-brand"> MiniMarket </span>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ProductImage',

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
      default: 4 / 3,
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

    imageStyle() {
      if (this.height != null) {
        const height = String(this.height)

        return {
          height: /^\d+(\.\d+)?$/.test(height) ? `${height}px` : height,
        }
      }

      return {
        aspectRatio: String(this.aspectRatio),
      }
    },
  },

  watch: {
    src() {
      this.image_failed = false
    },
  },
}
</script>

<style scoped>
.product-image {
  display: flex;
  width: 100%;
  min-width: 0;
  overflow: hidden;
  border-radius: 12px;
  background: #edf2ed;
}

.product-image-content {
  flex: 1;
  width: 100%;
  min-width: 0;
}

.product-placeholder {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  background: linear-gradient(145deg, #f2f6f1, #e7eee6);
}

.placeholder-brand {
  font-size: 15px;
  font-weight: 700;
  letter-spacing: 1px;
  color: #48765a;
}
</style>
