<template>
  <ComingSoon
    :title="`${section.title} Coming Soon`"
    :description="description"
    :icon="section.icon"
    back-to="/admin"
    back-label="Back to Dashboard"
  />
</template>

<script>
import ComingSoon from '@/components/common/ComingSoon.vue'
import { ADMIN_SECTIONS } from '@/constants/admin'

export default {
  layout: 'admin',

  components: {
    ComingSoon,
  },

  validate({ params }) {
    return ADMIN_SECTIONS.some((item) => item.path === `/admin/${params.section}`)
  },

  computed: {
    section() {
      return ADMIN_SECTIONS.find((item) => item.path === `/admin/${this.$route.params.section}`)
    },

    description() {
      return `${this.section.description} This section is currently under development and will be available soon.`
    },
  },
}
</script>
