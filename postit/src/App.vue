<script setup lang="ts"></script>

<template>


  <div class="mx-auto container py-20 px-6">
    <!-- Barre d'action en haut -->
    <div class="flex justify-between items-center mb-10">
      <router-link to="Add">
      <button
        class="flex items-center bg-gray-800 hover:bg-gray-700 text-white font-medium py-2 px-4 rounded-lg transition duration-150 ease-in-out">
        Add Post
      </button>
     </router-link>
  </div>
  </div>
 <RouterView/>
</template>

<style scoped></style>
