<template>
  <div class="w-fit mx-auto bg-gray-500 text-white font-semibold rounded-full px-3 py-0.5 sticky top-0">
    {{ time }}
  </div>
</template>

<script>
export default {
  props: ['time']
}
</script>

<style scoped>
@reference "tailwindcss";

</style>