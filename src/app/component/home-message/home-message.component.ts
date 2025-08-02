import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RequestService } from '../../services/request.service';
import { environment } from '../../../environments/environment.development';
import { Message } from '../../models/message';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-message',
  imports: [CommonModule, TranslateModule],
  templateUrl: './home-message.component.html',
  styleUrl: './home-message.component.css',
})
export class HomeMessageComponent {
  
  constructor(private request: RequestService) {}

  message?: Message[] = [];

  ngOnInit(): void {
    this.getData();
  }

  getData() {
    this.request.getData<Message[]>
    (environment.message.get).subscribe(
      (item) => {
        this.message = item;
      },
      (e) => {
        console.log('error');
        console.log(e);
      }
    );
  }
}
