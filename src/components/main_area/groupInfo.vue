<template>
  <div class="w-80 shrink-0 flex flex-col h-screen">
    <div class="text-center shrink-0 h-15 flex items-center justify-center gap-1 text-xl border-b border-gray-400 bg-gray-800 text-white">
      <span class="font-bold">Group Code:</span> <span>{{ groupCode }}</span>
    </div>
    <div class="bg-gray-200 grow overflow-y-auto p-3">
      <h1 class="text-center font-bold text-xl mb-2">Members</h1>
      <section class="space-y-2">
        <user-card v-for="user in members" :key="user.id" :id="user.id" :username="user.userName" @click="openChatWith"></user-card>
      </section>
    </div>
    <div class="bg-gray-800 h-15 shrink-0 flex justify-center items-center">
      <button class="leave-btn" @click="leaveGroup">Leave Group</button>
    </div>
  </div>
</template>

<script>
import userCard from '../general/userCard.vue';
import useUiStore from '@/stores/uiStore';
import useAuthStore from '@/stores/authStore';
import { mapState } from 'pinia';
import { mapActions } from 'pinia';
import signalRService from '@/services/signalRService';

export default {
  components: {
    userCard
  },
  data() {
    return {
      members: []
    };
  },
  computed: {
    ...mapState(useUiStore, ['selectedChat']),
    ...mapState(useAuthStore, ['currentUser']),
    groupCode() {
      return 'G-' + this.selectedChat.id;
    }
  },
  methods: {
    ...mapActions(useUiStore, ['selectChat', 'setSidebarContent', 'unselectChats']),
    async openChatWith(username) {
      if(this.currentUser.userName !== username) {
        const connection = await signalRService.getConnection();
        const response = await connection.invoke('GetPrivateChatId', username);
        if(response.succeeded) {
          this.selectChat({
            id: response.data,
            name: username,
            type: 'Private'
          });
          this.setSidebarContent('chatList');
        }
      }
    },
    async leaveGroup() {
      const ok = confirm('Are you sure you want to leave this group?\nIt will be deleted for you!');
      if(ok) {
        const connection = await signalRService.getConnection();
        const response = await connection.invoke('LeaveGroup', this.selectedChat.id);
        if(response.succeeded) {
          this.unselectChats();
        }
      }
    },
    memberLeftHandler(chatId, member) {
      if(this.selectedChat.id === chatId) {
        const idx = this.members.findIndex(m => m.id === member.id);
        if(idx !== -1) this.members.splice(idx, 1);
      }
    },
    memberJoinedHandler(chatId, member) {
      if(this.selectedChat.id === chatId) {
        const idx = this.members.findIndex(m => m.id === member.id);
        if(idx === -1) this.members.push(member);
      }
    }
  },
  async created() {
    const connection = await signalRService.getConnection();
    connection.on('MemberLeft', this.memberLeftHandler);
    connection.on('MemberJoined', this.memberJoinedHandler);
    const response = await connection.invoke('GetChatMembers', this.selectedChat.id);
    if(response.succeeded) this.members = response.data;
  },
  async beforeUnmount() {
    const connection = await signalRService.getConnection();
    connection.off('MemberLeft', this.memberLeftHandler);
    connection.off('MemberJoined', this.memberJoinedHandler);
  }
}
</script>

<style scoped>
@reference "tailwindcss";

.leave-btn { @apply
  text-white font-semibold bg-red-500 rounded-md py-1 px-8 hover:cursor-pointer
}
</style>