<template>
  <chat-app v-if="isAuthenticated"></chat-app>
  <the-auth v-else></the-auth>
</template>

<script>
import theAuth from './components/auth/theAuth.vue';
import chatApp from './components/chatApp.vue';
import useAuthStore from './stores/authStore';

export default {
  components: {
    theAuth,
    chatApp
  },
  computed: {
    isAuthenticated() {
      const authStore = useAuthStore();
      return Boolean(authStore.currentUser?.accessToken);
    }
  }
}
</script>

<style scoped>
@reference "tailwindcss";

</style>
