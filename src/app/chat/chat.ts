import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { NotificationSrevice } from '../services/notification';

@Component({
  selector: 'app-chat',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './chat.html',
  styleUrl: './chat.css'
})
export class ChatComponent implements OnInit {

  user = '';
  message = '';

  constructor(
    public notificationService: NotificationSrevice
  ) {}

  ngOnInit(): void {

    // START CONNECTION
    this.notificationService.startConnection();

    // RECEIVE MESSAGES
    this.notificationService.addMessageListener();
  }

  send() {

    if (this.user && this.message) {

      this.notificationService.sendMessage(
        this.user,
        this.message
      );

      this.message = '';
    }
  }
}