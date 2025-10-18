<template>
  <div class="flex justify-between shrink-0 bg-gray-800 items-center h-15 px-5 text-white">
    <h1 class="font-bold text-2xl">{{ name }}</h1>
    <button v-if="isGroup" class="btn" :class="{'active-btn': isChatInfoExpanded}" @click="toggleChatInfo">Info</button>
  </div>
</template>

<script>
import useUiStore from '@/stores/uiStore';
import useAuthStore from '@/stores/authStore';
import { mapState } from 'pinia';
import { mapActions } from 'pinia';

export default {
  computed: {
    ...mapState(useUiStore, ['selectedChat', 'isChatInfoExpanded']),
    ...mapState(useAuthStore, ['currentUser']),
    isGroup() {
      return this.selectedChat.type === 'Group';
    },
    name() {
      if(this.selectedChat.type === 'Private') {
        const members = this.selectedChat.name.split('|');
        if(this.currentUser.userName === members[0]) return members[1];
        else return members[0];
      }
      else return this.selectedChat.name;
    }
  },
  methods: {
    ...mapActions(useUiStore, ['toggleChatInfo'])
  }
}
</script>

<style scoped>
@reference "tailwindcss";

.btn { @apply
  border px-3 py-1 rounded-md bg-white border-sky-500 text-sky-500 font-semibold hover:cursor-pointer focus:outline-none
}

.active-btn { @apply
  bg-sky-500 text-white
}
</style>