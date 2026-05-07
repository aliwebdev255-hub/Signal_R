import { Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';

@Injectable({
  providedIn: 'root',
})
export class NotificationSrevice {

  private hubConnection!: signalR.HubConnection;

  public messages: any[] = [];

  private listenerAdded = false;

  constructor() {}

  // START CONNECTION
  startConnection() {

    // prevent multiple connections
    if (this.hubConnection?.state === signalR.HubConnectionState.Connected) {
      return;
    }

    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl('https://localhost:7060/notificationHub')
      .withAutomaticReconnect()
      .build();

    this.hubConnection.start()
      .then(() => {

        console.log('✅ SignalR Connected');

        this.addMessageListener(); // attach listener once

      })
      .catch(err => console.log('❌ Connection Error:', err));
  }

  // RECEIVE MESSAGE
  addMessageListener() {

    if (this.listenerAdded) return; // prevent duplicates

    this.listenerAdded = true;

    this.hubConnection.on('ReceiveMessage', (user, message) => {

      console.log("Received:", user, message);

      this.messages.push({ user, message });

    });
  }

  // SEND MESSAGE
  sendMessage(user: string, message: string) {

    console.log("Sending:", user, message);

    this.hubConnection.invoke('SendMessage', user, message)
      .catch(err => console.log(err));
  }

  // CONNECTION STATUS
  isConnected(): boolean {

    return this.hubConnection?.state === signalR.HubConnectionState.Connected;
  }
}