<script setup lang="ts">
const props= defineProps<{
  _id: string
  title: string
  content: string[0]
}>()
const emit = defineEmits<{
  (e: "deleted", id: string): void
  (e: "updated", note: { _id: string; title: string; content: string[0] }): void
}>()
import { deleteNote, updateNote } from "@/API/api";
import { ref } from "vue";
import { useRouter } from "vue-router";
const router = useRouter()
const isEditing = ref(false)
const deleted = ref(false)
const editTitle = ref(props.title)
const editContent = ref(props.content)
const currentTitle = ref(props.title)
const currentContent = ref(props.content)

function getRoute() {
  router.push('/detail/'+props._id)
}

function startEdit() {
  editTitle.value = currentTitle.value
  editContent.value = currentContent.value
  isEditing.value = true
}

function cancelEdit() {
  isEditing.value = false
}

async function saveEdit() {
  const payload = {
    title: editTitle.value.trim(),
    content: [editContent.value.trim()],
  }

  if (!payload.title) {
    alert("Le titre ne peut pas être vide.")
    return
  }

  const result = await updateNote(props._id, payload)
  if (result.success) {
    currentTitle.value = payload.title
    currentContent.value = payload.content[0]
    isEditing.value = false
    emit("updated", {
      _id: props._id,
      title: currentTitle.value,
      content: currentContent.value,
    })
  } else {
    alert("Impossible de modifier la note : " + (result.message || "Erreur inconnue"))
  }
}

async function removeNote() {
  if (!window.confirm("Voulez-vous vraiment supprimer cette note ?")) {
    return
  }

  const result = await deleteNote(props._id)
  if (result.success) {
    deleted.value = true
    emit("deleted", props._id)
  } else {
    alert("Impossible de supprimer la note : " + (result.message || "Erreur inconnue"))
  }
}

</script>

<template>
        <div v-if="!deleted"
          class="flex flex-col justify-between bg-pink-300 rounded-lg border border-pink-300 p-4 h-full overflow-hidden">
          <div class="flex-1 min-h-0 overflow-hidden">
            <template v-if="isEditing">
              <input
                v-model="editTitle"
                class="w-full px-3 py-2 rounded-md border border-gray-300 mb-3"
                placeholder="Titre"
              />
              <textarea
                v-model="editContent"
                rows="4"
                class="w-full px-3 py-2 rounded-md border border-gray-300"
                placeholder="Contenu"
              />
            </template>
            <template v-else>
              <h4 class="text-gray-800 font-bold mb-3 truncate">{{ currentTitle }}</h4>
              <div class="text-gray-700 line-clamp-4 break-words overflow-hidden">{{ currentContent }}</div>
            </template>
          </div>
          <div>
            <div class="flex items-center justify-between text-gray-800 gap-2">
              <button class="text-sm text-gray-800 underline" @click="getRoute">Detail</button>
              <div class="flex items-center gap-2">
                <button
                  @click="removeNote"
                  class="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 ring-offset-pink-300 focus:ring-black"
                  aria-label="delete note" role="button">
                  <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-trash" width="20"
                    height="20" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" fill="none"
                    stroke-linecap="round" stroke-linejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z"></path>
                    <line x1="4" y1="7" x2="20" y2="7"></line>
                    <path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"></path>
                    <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"></path>
                  </svg>
                </button>
                <button
                  v-if="!isEditing"
                  @click="startEdit"
                  class="w-8 h-8 rounded-full bg-gray-800 text-white flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 ring-offset-pink-300 focus:ring-black"
                  aria-label="edit note" role="button">
                  <svg xmlns="http://www.w3.org/2000/svg" class="icon icon-tabler icon-tabler-pencil" width="20"
                    height="20" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" fill="none"
                    stroke-linecap="round" stroke-linejoin="round">
                    <path stroke="none" d="M0 0h24v24H0z"></path>
                    <path d="M4 20h4l10.5 -10.5a1.5 1.5 0 0 0 -4 -4l-10.5 10.5v4"></path>
                    <line x1="13.5" y1="6.5" x2="17.5" y2="10.5"></line>
                  </svg>
                </button>
                <button
                  v-if="isEditing"
                  @click="saveEdit"
                  class="px-3 py-2 bg-green-600 text-white rounded-md"
                  type="button"
                >
                  Sauvegarder
                </button>
                <button
                  v-if="isEditing"
                  @click="cancelEdit"
                  class="px-3 py-2 bg-gray-300 text-gray-800 rounded-md"
                  type="button"
                >
                  Annuler
                </button>
              </div>
            </div>
          </div>
        </div>


</template>
