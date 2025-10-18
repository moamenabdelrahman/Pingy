<template>
  <div>
    <h1 class="font-bold mb-1">{{ title }}</h1>
    <input type="text" placeholder="Type a username" v-model="username" class="w-full input-field mb-4">
    <div class="space-y-2">
      <div v-if="!usersToShow.length">No search results!</div>
      <user-card v-for="user in usersToShow" :key="user.id" :id="user.id" :username="user.userName" @click="emitUserSelected"></user-card>
    </div>
  </div>
</template>

<script>
import userCard from './userCard.vue';
import useAuthStore from '@/stores/authStore';

export default {
  props: ['title', 'excludedUsers'],
  emits: ['userSelected'],
  components: {
    userCard
  },
  data() {
    return {
      username: '',
      users: [],
      authStore: useAuthStore()
    };
  },
  methods: {
    emitUserSelected(username) {
      this.$emit('userSelected', username);
      this.username = '';
    },
    async searchUsers() {
      const response = await fetch(`http://localhost:5186/users/search?searchTerm=${this.username}`, {
        headers: {
          'Authorization': `Bearer ${this.authStore.currentUser.accessToken}`
        }
      });
      const result = await response.json();
      if(result.succeeded) {
        this.users = result.data;
      }
    }
  },
  watch: {
    async username() {
      await this.searchUsers();
    }
  },
  computed: {
    usersToShow() {
      return this.users.filter(u => !this.excludedUsers.includes(u.userName));
    }
  },
  async created() {
    await this.searchUsers();
  }
}
</script>

<style scoped>
@reference "tailwindcss";

.input-field { @apply
  bg-white p-2 border border-gray-500 focus:outline-none rounded-md
}
</style>