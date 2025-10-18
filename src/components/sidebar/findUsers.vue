<template>
  <div class="p-3 bg-gray-200 h-full">
    <search-users title="Search for Users" :excluded-users="[]" @user-selected="openChatWith"></search-users>
  </div>
</template>

<script>
import searchUsers from '../general/searchUsers.vue';
import signalRService from '@/services/signalRService';
import useUiStore from '@/stores/uiStore';
import { mapActions } from 'pinia';

export default {
  components: {
    searchUsers
  },
  methods: {
    ...mapActions(useUiStore, ['selectChat', 'setSidebarContent']),
    async openChatWith(username) {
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
  }
}
</script>

<style scoped>
@reference "tailwindcss";

</style>