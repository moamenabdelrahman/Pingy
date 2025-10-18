import { defineStore } from "pinia";

const useUiStore = defineStore('ui', {
  state() {
    return {
      sidebarContent: 'chatList',
      selectedChat: null, // {id, name, type}
      isChatInfoExpanded: false
    };
  },
  actions: {
    setSidebarContent(content) {
      this.sidebarContent = content;
    },
    selectChat(chat) {
      this.selectedChat = chat;
    },
    unselectChats() {
      this.selectedChat = null;
    },
    expandChatInfo() {
      this.isChatInfoExpanded = true;
    },
    collapseChatInfo() {
      this.isChatInfoExpanded = false;
    },
    toggleChatInfo() {
      this.isChatInfoExpanded = !this.isChatInfoExpanded;
    }
  }
});

export default useUiStore;