<template>
  <div class="p-3 bg-gray-200 hover:cursor-pointer border-b" :class="selectedChatStyle" @click="selectChat(chat)">
    <div class="flex justify-between gap-3">
      <div class="font-bold text-[1.2rem] mb-2 control-text">{{ name }}</div>
      <div v-if="chat.lastMessage" class="text-nowrap text-sm">{{ time }}</div>
    </div>
    <div v-if="chat.lastMessage" class="flex gap-1">
      <div class="font-bold">{{ sender }}</div>
      <div class="control-text">{{ chat.lastMessage.content }}</div>
    </div>
    <div v-else class="font-semibold text-violet-600">
      Be the first one to talk! <i class="fa-solid fa-fire"></i>
    </div>
  </div>
</template>

<script>
import useAuthStore from '@/stores/authStore';
import useUiStore from '@/stores/uiStore';
import { mapState } from 'pinia';
import { mapActions } from 'pinia';
import timeService from '@/services/timeService';

export default {
  props: ['chat'],
  computed: {
    ...mapState(useAuthStore, ['currentUser']),
    ...mapState(useUiStore, ['selectedChat']),
    selectedChatStyle() {
      return { 'selected-chat': this.chat.id === this.selectedChat?.id };
    },
    name() {
      if(this.chat.type === 'Private') {
        const members = this.chat.name.split('|');
        if(this.currentUser.userName === members[0]) return members[1];
        else return members[0];
      }
      else return this.chat.name;
    },
    sender() {
      const sndr = this.currentUser.userName === this.chat.lastMessage.sender.userName? 'You': this.chat.lastMessage.sender.userName;
      if(sndr === 'You') {
        return 'You:';
      } else {
        return this.chat.type === 'Private'? '': (sndr + ':');
      }
    },
    time() {
      return timeService.formatHumanize(this.chat.lastMessage.timeStamp);
    }
  },
  methods: {
    ...mapActions(useUiStore, ['selectChat'])
  }
}
</script>

<style scoped>
@reference "tailwindcss";

.control-text { @apply
  text-ellipsis text-nowrap overflow-hidden
}

.selected-chat { @apply
  bg-sky-400
}
</style>