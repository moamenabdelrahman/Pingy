<template>
  <div class="p-3 flex flex-col bg-gray-200 h-full">
    <h1 class="font-bold">Group Code</h1>
    <input type="text" placeholder="Enter Group Code" class="w-full input-field mb-4" v-model.trim="groupCode">
    <button class="btn self-center" @click="joinGroup">Join</button>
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
      groupCode: ''
    };
  },
  computed: {
    ...mapState(useUiStore, ['selectedChat']),
    groupId() {
      return Number(this.groupCode.split('-')[1]);
    }
  },
  methods: {
    ...mapActions(useUiStore, ['setSidebarContent']),
    async joinGroup() {
      if(this.groupId > 0) {
        const connection = await signalRService.getConnection();
        const response = await connection.invoke('JoinGroup', this.groupId);
        if(response.succeeded) this.setSidebarContent('chatList');
      }
      else alert('Enter a valid group code!');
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
  border px-10 py-1 rounded-md border-sky-500 font-semibold bg-sky-500 text-white hover:cursor-pointer
}
</style>