<template>
  <div class="h-screen w-100 shrink-0 sticky top-0 border-r-2 border-gray-400 flex flex-col">
    <side-bar-header></side-bar-header>
    <side-bar-main-area></side-bar-main-area>
    <side-bar-footer></side-bar-footer>
  </div>
</template>

<script>
import sideBarHeader from './sideBarHeader.vue';
import sideBarMainArea from './sideBarMainArea.vue';
import sideBarFooter from './sideBarFooter.vue';

export default {
  components: {
    sideBarHeader,
    sideBarMainArea,
    sideBarFooter
  }
}
</script>

<style scoped>
@reference "tailwindcss";

</style>