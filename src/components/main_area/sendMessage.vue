<template>
  <div class="flex items-center shrink-0 gap-2 bg-gray-800 h-15 px-2">
    <input type="text" placeholder="Type a message" class="input-field grow" v-model.trim="message" @keyup.enter="send">
    <button class="btn" @click="send">Send</button>
  </div>
</template>

<script>
import signalRService from '@/services/signalRService';
import useUiStore from '@/stores/uiStore';
import { mapState } from 'pinia';
import { mapActions } from 'pinia';

export default {
  data() {
    return {
      message: ''
    };
  },
  computed: {
    ...mapState(useUiStore, ['selectedChat'])
  },
  methods: {
    ...mapActions(useUiStore, ['selectChat']),
    async send() {
      if(this.message) {
        const connection = await signalRService.getConnection();
        if(this.selectedChat.id !== -1) await connection.invoke('SendMessageToChat', this.selectedChat.id, this.message);
        else {
          const response = await connection.invoke('SendMessageToPerson', this.selectedChat.name, this.message);
          if(response.succeeded) {
            const currentChat = this.selectedChat;
            currentChat.id = response.data.id;
            this.selectChat(currentChat);
          }
        }
        this.message = '';
      }
    }
  }
}
</script>

<style scoped>
@reference "tailwindcss";

.input-field { @apply
  bg-white p-2 border border-gray-500 focus:outline-none rounded-md
}

.btn { @apply
  px-5 rounded-md font-semibold bg-sky-500 text-white hover:cursor-pointer py-2
}
</style>