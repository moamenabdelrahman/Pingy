<template>
  <div class="bg-sky-500 w-fit py-0.5 px-3 text-white text-sm font-semibold rounded-full hover:cursor-pointer" @click="$emit('click', username)">
    {{ username }}
  </div>
</template>

<script>
export default {
  props: ['username'],
  emits: ['click']
}
</script>

<style scoped>
@reference "tailwindcss";

</style>