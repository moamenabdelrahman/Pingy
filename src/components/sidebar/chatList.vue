<template>
  <div class="bg-gray-200 h-full">
    <div v-if="!chats.length" class="text-xl text-center pt-2">You don't have any chats yet!</div>
    <chat-item v-for="chat in chats" :key="chat.id" :chat="chat"></chat-item>
  </div>
</template>

<script>
import chatItem from './chatItem.vue';
import signalRService from '@/services/signalRService';

export default {
  components: {
    chatItem
  },
  data() {
    return {
      chats: []
    };
  },
  methods: {
    recieveChatPreviewHandler(chat) {
      const idx = this.chats.findIndex(c => c.id === chat.id);
      if(idx !== -1) this.chats.splice(idx, 1);
      this.chats.push(chat);
      this.sortChats();
    },
    sortChats() {
      this.chats.sort((a, b) => {
        a = a.lastMessage?.timeStamp || '';
        b = b.lastMessage?.timeStamp || '';
        if(a > b) return -1;
        else if(a < b) return 1;
        else return 0;
      });
    }
  },
  async created() {
    const connection = await signalRService.getConnection();
    connection.on('RecieveChatPreview', this.recieveChatPreviewHandler);

    this.chats = (await connection.invoke('GetChatList')).data;
    this.sortChats();
  },
  async beforeUnmount() {
    const connection = await signalRService.getConnection();
    connection.off('RecieveChatPreview', this.recieveChatPreviewHandler);
  }
}
</script>

<style scoped>
@reference "tailwindcss";

</style>