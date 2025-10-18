import * as signalR from '@microsoft/signalr';
import useAuthStore from '@/stores/authStore';

class SignalRService {
  constructor() {
    this.connection = null;
  }

  async getConnection() {
    if(!this.connection) {
      const authStore = useAuthStore();
      this.connection = new signalR.HubConnectionBuilder()
        .withUrl('http://localhost:5186/chat-hub', {
          accessTokenFactory() {
            return authStore.currentUser.accessToken;
          }
        })
        .withAutomaticReconnect()
        .build();
      
      this.connection.onclose(() => {
        console.log('SignalR disconnected!');
      });

      await this.connection.start();
      console.log('SignalR connected!');
    }

    return this.connection;
  }
}

export default new SignalRService();