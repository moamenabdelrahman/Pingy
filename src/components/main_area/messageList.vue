<template>
  <div class="py-5 px-3 flex flex-col-reverse gap-2 grow overflow-y-auto bg-image">
    <messages-group v-for="[day, msgs] in groupedMessages" :day="day" :messages="msgs"></messages-group>
  </div>
</template>

<script>
import messagesGroup from './messagesGroup.vue';
import signalRService from '@/services/signalRService';
import useUiStore from '@/stores/uiStore';
import { mapState } from 'pinia';
import timeService from '@/services/timeService';

export default {
  components: {
    messagesGroup
  },
  data() {
    return {
      messages: []
    };
  },
  computed: {
    ...mapState(useUiStore, ['selectedChat']),
    groupedMessages() {
      return Object.entries(this.messages.reduce((groups, message) => {
        const day = timeService.extractDayHumanized(message.timeStamp);
        if(!groups[day]) groups[day] = [];
        groups[day].push(message);
        return groups;
      }, {}));
    }
  },
  methods: {
    recieveMessageHandler(chatId, newMessage) {
      if(this.selectedChat.id === chatId) {
        const idx = this.messages.findIndex(m => m.id === newMessage.id);
        if(idx === -1) {
          this.messages.unshift(newMessage);
          this.sortMessages();
        }
      }
    },
    sortMessages() {
      this.messages.sort((a, b) => {
        if(a.timeStamp > b.timeStamp) return -1;
        else if(a.timeStamp < b.timeStamp) return 1;
        else return 0;
      });
    }
  },
  async created() {
    const connection = await signalRService.getConnection();
    connection.on('RecieveMessage', this.recieveMessageHandler);
    const response = await connection.invoke('GetChatMessages', this.selectedChat.id);
    this.messages = response.data || [];
  },
  async beforeUnmount() {
    const connection = await signalRService.getConnection();
    connection.off('RecieveMessage', this.recieveMessageHandler);
  }
}
</script>

<style scoped>
@reference "tailwindcss";

.bg-image {
  background-image: url(/src/assets/images/blue-background-white-doodles-set_78370-3164.jpg);
  background-size: 15% auto;
}
</style>