<template>
  <div class="p-3 divide-y-2 bg-gray-200 h-full">
    <section class="pb-5 flex flex-col">
      <h1 class="font-bold">Group Name</h1>
      <input type="text" placeholder="Type Group Name" class="w-full input-field mb-2" v-model="groupName">
      <h2 class="font-bold">Selected Members</h2>
      <div class="flex bg-gray-400 rounded-sm p-2 gap-2 overflow-x-auto mb-3">
        <div v-if="!selectedMembers.length" class="text-white font-semibold">No selected members yet!</div>
        <user-badge v-for="username in selectedMembers" :username="username" @click="unselectUser"></user-badge>
      </div>
      <button class="btn self-center hover:cursor-pointer" @click="createGroup">Create</button>
    </section>
    <section class="pt-5">
      <search-users title="Pick the members" :excluded-users="selectedMembers" @user-selected="selectUser"></search-users>
    </section>
  </div>
</template>

<script>
import userBadge from './userBadge.vue';
import searchUsers from '../general/searchUsers.vue';
import signalRService from '@/services/signalRService';
import useUiStore from '@/stores/uiStore';

export default {
  components: {
    userBadge,
    searchUsers
  },
  data() {
    return {
      groupName: '',
      selectedMembers: []
    };
  },
  methods: {
    selectUser(username) {
      this.selectedMembers.push(username);
    },
    unselectUser(username) {
      const idx = this.selectedMembers.indexOf(username);
      this.selectedMembers.splice(idx, 1);
    },
    async createGroup() {
      if(!this.groupName || !this.selectedMembers.length) {
        alert('Group Name and members are required!');
        return;
      }

      const connection = await signalRService.getConnection();
      await connection.invoke('CreateGroup', this.groupName, this.selectedMembers)
        .then((_) => {
          const uiStore = useUiStore();
          uiStore.setSidebarContent('chatList');
        })
        .catch((error) => alert(error.message));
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
  border px-10 py-1 rounded-md border-sky-500 font-semibold bg-sky-500 text-white
}
</style>