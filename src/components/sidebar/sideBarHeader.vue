<template>
  <div class="flex justify-between items-center px-3 h-15 gap-2 bg-gray-800 border-b">
    <button class="btn"
      :class="{'active-btn': currentContent === 'chatList'}"
      @click="goTo('chatList')"
    >Chats</button>
    <button class="btn"
      :class="{'active-btn': currentContent === 'findUsers'}"
      @click="goTo('findUsers')"
    >Find Users</button>
    <button class="btn"
      :class="{'active-btn': currentContent === 'createGroup'}"
      @click="goTo('createGroup')"
    >Create Group</button>
    <button class="btn"
      :class="{'active-btn': currentContent === 'joinGroup'}"
      @click="goTo('joinGroup')"
    >Join Group</button>
  </div>
</template>

<script>
import useUiStore from '@/stores/uiStore';

export default {
  computed: {
    currentContent() {
      const uiStore = useUiStore();
      return uiStore.sidebarContent;
    }
  },
  methods: {
    goTo(sidebarContent) {
      const uiStore = useUiStore();
      uiStore.setSidebarContent(sidebarContent);
    }
  }
}
</script>

<style scoped>
@reference "tailwindcss";

.btn { @apply
  border px-1 py-1 rounded-md bg-white border-sky-500 text-sky-500 font-semibold hover:cursor-pointer
}

.active-btn { @apply
  bg-sky-500 text-white
}
</style>