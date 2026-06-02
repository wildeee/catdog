<template>
  <v-container class="py-6">
    <div class="d-flex align-center mb-4 gap-2">
      <v-btn variant="text" :to="{ name: 'admin-list' }">
        <v-icon start>mdi-arrow-left</v-icon>
        Voltar
      </v-btn>
      <h1 class="text-h5 font-weight-bold">{{ isEditMode ? 'Editar animal' : 'Cadastrar animal' }}</h1>
    </div>

    <v-card class="pa-4" max-width="700">
      <v-form ref="formRef" @submit.prevent="handleSubmit">
        <v-row>
          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.name"
              label="Nome"
              :rules="[required]"
            />
          </v-col>

          <v-col cols="12" sm="6">
            <v-select
              v-model="form.type"
              label="Tipo"
              :items="typeOptions"
              item-title="label"
              item-value="value"
              :rules="[required]"
            />
          </v-col>

          <v-col cols="12" sm="6">
            <v-select
              v-model="form.sex"
              label="Sexo"
              :items="sexOptions"
              item-title="label"
              item-value="value"
              :rules="[required]"
            />
          </v-col>

          <v-col cols="12" sm="6">
            <v-select
              v-model="form.size"
              label="Porte"
              :items="sizeOptions"
              item-title="label"
              item-value="value"
              :rules="[required]"
            />
          </v-col>

          <v-col cols="12" sm="6">
            <v-text-field
              v-model.number="form.age"
              label="Idade (anos)"
              type="number"
              min="0"
              :rules="[required, ageRule]"
            />
          </v-col>

          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.city"
              label="Cidade"
              :rules="[required]"
            />
          </v-col>

          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.state"
              label="Estado (UF)"
              maxlength="2"
              :rules="[required, stateRule]"
              @input="form.state = (form.state as string).toUpperCase()"
            />
          </v-col>

          <v-col cols="12">
            <v-textarea
              v-model="form.description"
              label="Descrição (opcional)"
              rows="3"
            />
          </v-col>

          <v-col cols="12">
            <p class="text-subtitle-2 mb-2">Fotos <span class="text-error">*</span></p>
            <AdminPhotoUpload v-model="form.photos" />
            <p v-if="photoError" class="text-error text-caption mt-1">{{ photoError }}</p>
          </v-col>

          <v-col cols="12">
            <p class="text-subtitle-2 mb-2 mt-2">Dados do doador</p>
          </v-col>

          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.donorName"
              label="Nome do doador"
              :rules="[required]"
            />
          </v-col>

          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.donorCity"
              label="Cidade do doador"
              :rules="[required]"
            />
          </v-col>

          <v-col cols="12" sm="6">
            <v-text-field
              v-model="form.donorPhone"
              label="Telefone do doador"
              :rules="[required]"
            />
          </v-col>
        </v-row>

        <v-alert v-if="submitError" type="error" density="compact" class="mb-4">
          {{ submitError }}
        </v-alert>

        <v-btn type="submit" color="primary" :loading="submitting" class="mt-2">
          {{ isEditMode ? 'Salvar alterações' : 'Cadastrar animal' }}
        </v-btn>
      </v-form>
    </v-card>

    <v-snackbar v-model="snackbar" color="success" :timeout="3000">
      {{ snackbarMessage }}
    </v-snackbar>
  </v-container>
</template>

<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import AdminPhotoUpload from '../../components/admin/AdminPhotoUpload.vue';
import { useAdminAnimalStore } from '../../stores/adminAnimalStore';
import type { Photo } from '../../types/admin.types';
import { AnimalSex, AnimalSize, AnimalType } from '../../types/animal.types';

const route = useRoute();
const router = useRouter();
const store = useAdminAnimalStore();

const isEditMode = computed(() => route.name === 'admin-animal-edit');
const animalId = computed(() => route.params.id as string);

const formRef = ref<{ validate(): Promise<{ valid: boolean }> } | null>(null);
const submitting = ref(false);
const submitError = ref<string | null>(null);
const photoError = ref<string | null>(null);
const snackbar = ref(false);
const snackbarMessage = ref('');

const form = ref({
  name: '',
  type: '' as AnimalType,
  sex: '' as AnimalSex,
  size: '' as AnimalSize,
  age: 0,
  city: '',
  state: '',
  description: '',
  photos: [] as Photo[],
  donorName: '',
  donorCity: '',
  donorPhone: '',
});

const typeOptions = [
  { label: 'Cachorro', value: AnimalType.dog },
  { label: 'Gato', value: AnimalType.cat },
];

const sexOptions = [
  { label: 'Macho', value: AnimalSex.male },
  { label: 'Fêmea', value: AnimalSex.female },
];

const sizeOptions = [
  { label: 'Pequeno', value: AnimalSize.small },
  { label: 'Médio', value: AnimalSize.medium },
  { label: 'Grande', value: AnimalSize.large },
];

const required = (v: unknown) => !!v || 'Campo obrigatório.';
const ageRule = (v: number) => v >= 0 || 'Idade deve ser maior ou igual a 0.';
const stateRule = (v: string) => (!!v && /^[A-Z]{2}$/.test(v)) || 'Informe a sigla do estado (ex: PR).';

async function handleSubmit(): Promise<void> {
  submitError.value = null;
  photoError.value = null;

  const result = await formRef.value?.validate();
  if (!result?.valid) return;

  if (form.value.photos.length < 1) {
    photoError.value = 'Adicione ao menos uma foto para continuar.';
    return;
  }

  submitting.value = true;

  try {
    if (isEditMode.value) {
      await store.updateAnimal(animalId.value, {
        name: form.value.name,
        type: form.value.type,
        sex: form.value.sex,
        size: form.value.size,
        age: form.value.age,
        city: form.value.city,
        state: form.value.state,
        description: form.value.description || undefined,
        photos: form.value.photos,
        donorName: form.value.donorName,
        donorCity: form.value.donorCity,
        donorPhone: form.value.donorPhone,
      });
      snackbarMessage.value = 'Animal atualizado com sucesso.';
    } else {
      await store.createAnimal({
        name: form.value.name,
        type: form.value.type,
        sex: form.value.sex,
        size: form.value.size,
        age: form.value.age,
        city: form.value.city,
        state: form.value.state,
        description: form.value.description || undefined,
        photos: form.value.photos,
        donorName: form.value.donorName,
        donorCity: form.value.donorCity,
        donorPhone: form.value.donorPhone,
      });
      snackbarMessage.value = 'Animal cadastrado com sucesso.';
    }

    snackbar.value = true;
    setTimeout(() => router.push({ name: 'admin-list' }), 1500);
  } catch (err) {
    submitError.value = err instanceof Error ? err.message : 'Erro ao salvar o animal.';
  } finally {
    submitting.value = false;
  }
}

onMounted(async () => {
  document.title = (isEditMode.value ? 'Editar animal' : 'Cadastrar animal') + ' | CatDog';

  if (isEditMode.value && animalId.value) {
    if (store.animals.length === 0) {
      await store.loadAnimals();
    }

    const animal = store.animals.find((a) => a._id === animalId.value);
    if (animal) {
      form.value.name = animal.name;
      form.value.type = animal.type;
      form.value.sex = animal.sex;
      form.value.size = animal.size;
      form.value.age = animal.age;
      form.value.city = animal.city;
      form.value.state = animal.state;
      form.value.description = animal.description ?? '';
      form.value.photos = [...animal.photos];
      form.value.donorName = animal.donor.name;
      form.value.donorCity = animal.donor.city;
      form.value.donorPhone = animal.donor.phone;
    }
  }
});
</script>
