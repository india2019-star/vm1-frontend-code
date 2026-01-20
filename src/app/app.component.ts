import { Component } from '@angular/core';
import { MessageService } from './services/message.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'vm1-frontend';

  messages: string[] = [];

  constructor(private service: MessageService) {}

  ngOnInit() {
    this.service.getAllMessage().subscribe((data: any) => {
      this.messages = data;
    });
  }
}
