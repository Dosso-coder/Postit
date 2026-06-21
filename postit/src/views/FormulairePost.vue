<script setup lang="ts">
import { createNote, getDetail, updateNote } from "../API/api";
import { ref, onMounted } from "vue";
import { useRouter, useRoute } from "vue-router";

const router = useRouter();
const route = useRoute();
const noteId = route.params.id as string | undefined;
const isEditing = ref(Boolean(noteId));

const isLoading = ref(false);
const errorMessage = ref("");

const notesForm = ref({
  title: "",
  content: [""], // au moins un champ
});

onMounted(async () => {
  if (!noteId) {
    return;
  }

  const detail = await getDetail(noteId);
  if (detail) {
    notesForm.value.title = detail.title || "";
    notesForm.value.content = Array.isArray(detail.content)
      ? detail.content
      : detail.content
      ? [detail.content]
      : [""];
  }
});

// ajouter une ligne
const addLine = () => {
  notesForm.value.content.push("");
};

// supprimer une ligne
const removeLine = (index: number) => {
  if (notesForm.value.content.length > 1) {
    notesForm.value.content.splice(index, 1);
  }
};

const saveNote = async () => {
  errorMessage.value = "";

  const title = notesForm.value.title.trim();

  const cleanedContent = notesForm.value.content
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  if (!title) {
    errorMessage.value = "Veuillez entrer un titre.";
    return;
  }

  if (cleanedContent.length === 0) {
    errorMessage.value = "Veuillez ajouter au moins un contenu.";
    return;
  }

  isLoading.value = true;

  try {
    if (isEditing.value && noteId) {
      const result = await updateNote(noteId, {
        title,
        content: cleanedContent,
      });
      if (!result.success) {
        errorMessage.value =
          result.message || "Impossible de mettre à jour la note.";
        return;
      }
      alert("Note mise à jour avec succès");
    } else {
      await createNote({
        title,
        content: cleanedContent,
      });
    }

    // reset
    notesForm.value.title = "";
    notesForm.value.content = [""];

    router.push("/");
  } catch (error: any) {
    errorMessage.value =
      error?.response?.data?.message || "Une erreur est survenue.";
  } finally {
    isLoading.value = false;
  }
};
</script>

<template>
  <div class="flex justify-center mt-20 px-8">
    <form @submit.prevent="saveNote" class="max-w-2xl w-full">
      <div class="border shadow rounded-lg p-4 dark:bg-gray-600">
        <h2 class="text-xl text-gray-600 dark:text-gray-300 pb-4">
          {{ isEditing.value ? 'Modifier une note' : 'Ajouter une note' }}
        </h2>

        <div class="flex flex-col gap-4">
          <!-- ERROR -->
          <p v-if="errorMessage" class="text-red-500 text-sm">
            {{ errorMessage }}
          </p>

          <!-- TITLE -->
          <div>
            <label class="text-gray-600 dark:text-gray-400">Titre</label>
            <input
              type="text"
              v-model="notesForm.title"
              placeholder="Titre"
              class="w-full px-4 py-2 mt-1 rounded-xl"
            />
          </div>

          <!-- CONTENT ARRAY -->
          <div>
            <label class="text-gray-600 dark:text-gray-400">
              Contenu (liste)
            </label>

            <div
              v-for="(item, index) in notesForm.content"
              :key="index"
              class="flex gap-2 mt-2"
            >
              <input
                type="text"
                v-model="notesForm.content[index]"
                placeholder="Élément..."
                class="flex-1 px-3 py-2 rounded-lg"
              />

              <button
                type="button"
                @click="removeLine(index)"
                class="px-3 bg-red-500 text-white rounded-md"
              >
                -
              </button>
            </div>

            <button
              type="button"
              @click="addLine"
              class="mt-3 px-3 py-1 bg-green-600 text-white rounded-md"
            >
              + Ajouter
            </button>
          </div>

          <!-- SUBMIT -->
          <div class="flex justify-end">
            <button
              :disabled="isLoading"
              class="py-2 px-4 bg-violet-700 rounded-md text-white disabled:opacity-50"
              type="submit"
            >
              {{ isLoading ? "Envoi..." : "Enregistrer" }}
            </button>
          </div>
        </div>
      </div>
    </form>
  </div>
</template>
