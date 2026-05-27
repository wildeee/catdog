<template>
  <v-carousel
    :show-arrows="hasMultiplePhotos ? 'hover' : false"
    :hide-delimiters="!hasMultiplePhotos"
    height="360"
    class="photo-carousel"
  >
    <v-carousel-item
      v-for="(photo, index) in photos"
      :key="photo.url"
    >
      <v-img
        :src="photo.url"
        :alt="`Foto ${index + 1}`"
        height="360"
        cover
      />
    </v-carousel-item>
  </v-carousel>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Photo } from '../../types/animal.types';

const props = defineProps<{
  photos: Photo[];
}>();

const hasMultiplePhotos = computed(() => props.photos.length > 1);
</script>
