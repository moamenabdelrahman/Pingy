<template>
  <div class="grow overflow-y-auto">
    <chat-list v-if="currentContent === 'chatList'"></chat-list>
    <find-users v-if="currentContent === 'findUsers'"></find-users>
    <create-group v-if="currentContent === 'createGroup'"></create-group>
    <join-group v-if="currentContent === 'joinGroup'"></join-group>
  </div>
</template>

<script>
import chatList from './chatList.vue';
import findUsers from './findUsers.vue';
import createGroup from './createGroup.vue';
import joinGroup from './joinGroup.vue';
import useUiStore from '@/stores/uiStore';

export default {
  components: {
    chatList,
    findUsers,
    createGroup,
    joinGroup
  },
  computed: {
    currentContent() {
      const uiStore = useUiStore();
      return uiStore.sidebarContent;
    }
  }
}
</script>

<style scoped>
@reference "tailwindcss";

</style>