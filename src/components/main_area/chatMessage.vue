<template>
  <div class="w-fit p-2 min-w-50 bg-gray-300"
    :class="msgStyle"
  >
    <div v-if="!sentByMe" class="text-gray-800 text-sm font-bold">{{ sender }}</div>
    <div class="flex gap-x-2 flex-wrap items-end">
      <div>{{ content }}</div>
      <div class="ml-auto text-nowrap text-gray-700 text-sm" :class="{'text-white/70': sentByMe}">{{ time }}</div>
    </div>
  </div>
</template>

<script>
import timeService from '@/services/timeService';
import useAuthStore from '@/stores/authStore';
import { mapState } from 'pinia';

export default {
  props: ['senderUsername', 'content', 'timestamp'],
  computed: {
    ...mapState(useAuthStore, ['currentUser']),
    time() {
      return timeService.extractTime(this.timestamp);
    },
    sender() {
      return '@' + this.senderUsername;
    },
    sentByMe() {
      return this.senderUsername === this.currentUser.userName;
    },
    msgStyle() {
      return {
        'bg-gray-800 self-end ml-30 text-white': this.sentByMe,
        'mr-30': !this.sentByMe
      };
    }
  }
}
</script>

<style scoped>
@reference "tailwindcss";

</style>