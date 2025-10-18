import { defineStore } from "pinia";

const userDataFromStorage = JSON.parse(localStorage.getItem('chatapp:user_data'));

const useAuthStore = defineStore('auth', {
  state() {
    return {
      currentUser: userDataFromStorage
    };
  },
  actions: {
    setUser(userData) {
      this.currentUser = userData;
      localStorage.setItem('chatapp:user_data', JSON.stringify(userData));
    },
    logout() {
      this.currentUser = null;
      localStorage.removeItem('chatapp:user_data');
    }
  }
});

export default useAuthStore;