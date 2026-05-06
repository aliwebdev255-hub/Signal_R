import { Component, signal, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NotificationSrevice } from './services/notification';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {

  // existing signal
  protected readonly title = signal('notification-hub');

  // connection status signal
  isConnected = signal(false);

  constructor(private notificationService: NotificationSrevice) {}

  ngOnInit() {

    // 1. Start SignalR connection
    this.notificationService.startConnection();

    // 2. Check connection after short delay
    setTimeout(() => {
      this.isConnected.set(this.notificationService.isConnected());

      console.log('SignalR Connected:', this.isConnected());
    }, 3000);
  }
}