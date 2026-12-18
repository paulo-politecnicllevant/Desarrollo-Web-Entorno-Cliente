<template>
  <div class="about">
    <h1>This is an about page</h1>
    <h2 :style="'color:'+color">El color es {{color}}</h2>
    <button @click="canviaColor">Canviar el color</button>
  </div>
</template>

<script setup>
  import {ref} from "vue";

  const color = ref("red")

  function canviaColor() {
    color.value = "green"
  }
</script>

<style>
@media (min-width: 1024px) {
  .about {
    min-height: 100vh;
    display: flex;
    align-items: center;
  }
}
</style>
