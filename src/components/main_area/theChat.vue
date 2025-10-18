<template>
  <div class="flex">
    <div class="h-screen flex flex-col grow border-r-2 border-gray-400">
      <chat-header></chat-header>
      <message-list></message-list>
      <send-message></send-message>
    </div>
    <group-info v-if="isChatInfoExpanded"></group-info>
  </div>
</template>

<script>
import chatHeader from './chatHeader.vue';
import messageList from './messageList.vue';
import sendMessage from './sendMessage.vue';
import groupInfo from './groupInfo.vue';
import useUiStore from '@/stores/uiStore';
import { mapState } from 'pinia';
import { mapActions } from 'pinia';

export default {
  components: {
    chatHeader,
    messageList,
    sendMessage,
    groupInfo
  },
  computed: {
    ...mapState(useUiStore, ['isChatInfoExpanded'])
  },
  methods: {
    ...mapActions(useUiStore, ['expandChatInfo', 'collapseChatInfo'])
  },
  beforeUnmount() {
    this.collapseChatInfo();
  }
}
</script>