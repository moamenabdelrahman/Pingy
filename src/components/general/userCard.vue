<template>
  <div class="rounded-full bg-sky-400 flex justify-between items-center px-7 py-2 font-semibold hover:cursor-pointer" @click="$emit('click', username)">
    <div class="text-white">{{ username }}</div>
    <div v-if="username === currentUser.userName" class="bg-white text-sky-500 rounded-full text-sm px-3 border">You</div>
  </div>
</template>

<script>
import useAuthStore from '@/stores/authStore';
import { mapState } from 'pinia';

export default {
  props: ['id', 'username'],
  emits: ['click'],
  computed: {
    ...mapState(useAuthStore, ['currentUser'])
  }
}
</script>

<style scoped>
@reference "tailwindcss";

</style>