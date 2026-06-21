<script setup lang="ts">
import CardNote  from '../components/CardNote.vue';
import { getNote } from '../API/api';
import{ref, onMounted} from 'vue';
const notes = ref([]);
onMounted(async ()=> {
  notes.value = await getNote();
})

function onDeleted(id:string) {
  notes.value = notes.value.filter((note:any) => note._id !== id)
}

function onUpdated(updatedNote:any) {
  notes.value = notes.value.map((note:any) =>
    note._id === updatedNote._id ? { ...note, title: updatedNote.title, content: [updatedNote.content] } : note
  )
}

console.log(notes);

</script>
<template>
  <div class="mx-auto container py-20 px-6">
    <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
      <CardNote v-for="note in notes" :key="note._id" :_id="note._id" :title="note.title" :content="note.content[0]" @deleted="onDeleted" @updated="onUpdated"/>
    </div>
  </div>
</template>
