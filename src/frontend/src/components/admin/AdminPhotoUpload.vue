<template>
  <div>
    <div v-if="modelValue.length > 0" class="d-flex flex-wrap gap-2 mb-3">
      <div
        v-for="(photo, index) in modelValue"
        :key="photo.url"
        class="position-relative"
        style="width: 80px; height: 80px;"
      >
        <v-img
          :src="resolveUrl(photo.url)"
          width="80"
          height="80"
          cover
          class="rounded"
        />
        <v-btn
          icon
          size="x-small"
          color="error"
          class="position-absolute"
          style="top: -8px; right: -8px;"
          @click="removePhoto(index)"
        >
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </div>
    </div>

    <v-alert
      v-if="showMinPhotosWarning"
      type="warning"
      density="compact"
      class="mb-2"
    >
      O animal deve ter ao menos uma foto.
    </v-alert>

    <v-alert
      v-if="uploadError"
      type="error"
      density="compact"
      class="mb-2"
    >
      {{ uploadError }}
    </v-alert>

    <v-btn
      color="primary"
      variant="outlined"
      :loading="uploading"
      @click="triggerFileInput"
    >
      <v-icon start>mdi-camera</v-icon>
      Adicionar foto
    </v-btn>

    <input
      ref="fileInputRef"
      type="file"
      accept="image/*"
      style="display: none;"
      @change="onFileSelected"
    />
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { uploadPhoto } from '../../services/admin-animal.service';
import type { Photo } from '../../types/admin.types';

const props = withDefaults(
  defineProps<{
    modelValue: Photo[];
    minPhotos?: number;
  }>(),
  { minPhotos: 1 }
);

const emit = defineEmits<{
  'update:modelValue': [photos: Photo[]];
}>();

const BASE_URL = (import.meta.env.VITE_API_URL as string | undefined) ?? 'http://localhost:3000';

const fileInputRef = ref<HTMLInputElement | null>(null);
const uploading = ref(false);
const uploadError = ref<string | null>(null);
const showMinPhotosWarning = ref(false);

function resolveUrl(url: string): string {
  if (url.startsWith('http')) return url;
  return `${BASE_URL}${url}`;
}

function triggerFileInput(): void {
  fileInputRef.value?.click();
}

function removePhoto(index: number): void {
  if (props.modelValue.length <= props.minPhotos) {
    showMinPhotosWarning.value = true;
    return;
  }
  showMinPhotosWarning.value = false;
  const updated = props.modelValue.filter((_, i) => i !== index);
  emit('update:modelValue', updated);
}

async function onFileSelected(event: Event): Promise<void> {
  const target = event.target as HTMLInputElement;
  const file = target.files?.[0];
  if (!file) return;

  uploading.value = true;
  uploadError.value = null;
  showMinPhotosWarning.value = false;

  try {
    const { url } = await uploadPhoto(file);
    const newOrder = props.modelValue.length;
    emit('update:modelValue', [...props.modelValue, { url, order: newOrder }]);
  } catch (err) {
    uploadError.value = err instanceof Error ? err.message : 'Erro ao fazer upload da foto.';
  } finally {
    uploading.value = false;
    if (fileInputRef.value) fileInputRef.value.value = '';
  }
}
</script>
