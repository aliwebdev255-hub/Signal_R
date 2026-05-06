import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';

@Injectable({
  providedIn: 'root',
})
export class NotificationSrevice {

  private hubConnection!: signalR.HubConnection;

  constructor() { }

  // STEP 1: Start connection
  startConnection() {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl('https://localhost:7060/notificationHub') 
      .withAutomaticReconnect()
      .build();

    this.hubConnection
      .start()
      .then(() => console.log('✅ SignalR Connected'))
      .catch(err => console.log('❌ Connection Error: ', err));
  }

  // STEP 2: Listen for messages
  addNotificationListener(callback: (message: string) => void) {
    this.hubConnection.on('ReceiveNotification', (message) => {
      callback(message);
    });
  }

  // STEP 3: Check connection status
  isConnected(): boolean {
    return this.hubConnection?.state === signalR.HubConnectionState.Connected;
  }
}

