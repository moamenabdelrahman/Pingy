<template>
  <div class="h-15 flex gap-2 px-3 bg-gray-800 items-center">
    <div class="w-10 shrink-0 h-10 bg-sky-200 rounded-full flex justify-center items-center text-sky-500">
      <i class="fa-solid fa-user"></i>
    </div>
    <div class="control-text">
      <div class="font-semibold control-text text-white">{{ currentUser.userName }}</div>
      <div class="text-white/70 font-bold text-sm control-text">{{ currentUser.email }}</div>
    </div>
    <button class="btn shrink-0" @click="logout">Logout</button>
  </div>
</template>

<script>
import useAuthStore from '@/stores/authStore';
import { mapState } from 'pinia';

export default {
  methods: {
    logout() {
      const authStore = useAuthStore();
      authStore.logout();
      window.location.reload();
    }
  },
  computed: {
    ...mapState(useAuthStore, ['currentUser'])
  }
}
</script>

<style scoped>
@reference "tailwindcss";

.btn { @apply
  border px-3 py-1 rounded-md border-sky-500 font-semibold bg-sky-500 text-white ml-auto hover:cursor-pointer
}

.control-text { @apply
  overflow-hidden text-ellipsis text-nowrap
}
</style>