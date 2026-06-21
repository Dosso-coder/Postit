<script setup lang="ts">
import { getDetail } from "../API/api";
import { ref , onMounted} from "vue";
import { useRoute } from 'vue-router'

const detailRoute= useRoute()
const id= detailRoute.params.id as string
const detail = ref<any>(null);
onMounted(async() => {
  detail.value = await getDetail(id);
  // console.log(await getDetail(id))
})
</script>


<template>
 <div class="display: flex; justify-content: center">
<div v-if="detail">

    <div class="relative flex flex-col my-6 bg-pink-300 shadow-sm border border-slate-200 rounded-lg w-96 p-6 ">
    <div class="flex items-center mb-4">

      <h5 class="ml-3 text-slate-800 text-xl font-semibold">
      {{ detail.title }}

      </h5>
    </div>
    <div class="block text-slate-600 leading-normal font-light mb-4 overflow-auto">
    {{ detail.content [0]}}
    </div>
    <div>
     <router-link to="/">
        <button>back</button>
     </router-link>
    </div>
  </div>
</div>
</div>
</template>
