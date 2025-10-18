<template>
  <div class="grow focus:outline-none" tabindex="0" @keydown.escape="unselectChats">
    <the-chat v-if="selectedChat" :key="selectedChat.id"></the-chat>
    <logo-area v-else></logo-area>
  </div>
</template>

<script>
import logoArea from './logoArea.vue';
import theChat from './theChat.vue';
import useUiStore from '@/stores/uiStore';
import { mapActions } from 'pinia';
import { mapState } from 'pinia';

export default {
  components: {
    logoArea,
    theChat
  },
  methods: {
    ...mapActions(useUiStore, ['unselectChats'])
  },
  computed: {
    ...mapState(useUiStore, ['selectedChat'])
  }
}
</script>

<style scoped>
@reference "tailwindcss";

</style>