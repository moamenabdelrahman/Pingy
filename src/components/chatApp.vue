<template>
  <div class="flex">
    <side-bar></side-bar>
    <main-area></main-area>
  </div>
</template>

<script>
import sideBar from './sidebar/sideBar.vue';
import mainArea from './main_area/mainArea.vue';

export default {
  components: {
    sideBar,
    mainArea
  }
}
</script>

<style scoped>
@reference "tailwindcss";

</style>