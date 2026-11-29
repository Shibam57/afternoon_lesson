<script setup>
import { computed, ref, watch } from 'vue'
import { getImageUrl } from '../../utils/imageUrl.js'
import AppIcon from '../layout/AppIcon.vue'

const props = defineProps({
  image: { type: String, default: '' },
  alt: { type: String, default: 'Lesson photo' },
  compact: { type: Boolean, default: false },
  loading: { type: String, default: 'lazy' },
})

const failed = ref(false)
const imageUrl = computed(() => getImageUrl(props.image))

// When the API loads a new lesson/photo, allow its image to load again.
watch(imageUrl, () => {
  failed.value = false
})
</script>

<template>
  <img
    v-if="imageUrl && !failed"
    :src="imageUrl"
    :alt="alt"
    :loading="loading"
    decoding="async"
    class="h-full w-full object-cover"
    @error="failed = true"
  />

  <div
    v-else
    role="img"
    :aria-label="imageUrl ? `${alt} unavailable` : `No uploaded image for ${alt}`"
    class="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-100 px-2 text-center text-slate-400"
  >
    <AppIcon name="image" :size="compact ? 19 : 28" />
    <span v-if="!compact" class="text-xs font-semibold leading-5">
      {{ imageUrl ? 'Image unavailable' : 'No image uploaded' }}
    </span>
  </div>
</template>
