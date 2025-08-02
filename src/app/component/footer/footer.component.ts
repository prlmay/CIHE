import { CommonModule, NgFor } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RequestService } from '../../services/request.service';
import { Social } from '../../models/social';
import { Pages } from '../../models/pages';
import { environment } from '../../../environments/environment.development';
import { RouterLink } from '@angular/router';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { LogoComponent } from '../logo/logo.component';
import { Call } from '../../models/call';
import { Email } from '../../models/email';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [
    NgFor, RouterLink, 
    HttpClientModule, LogoComponent,
    TranslateModule
  ],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css',
  providers: [RequestService],
})
export class FooterComponent implements OnInit {
  constructor(private request: RequestService) {}

  soc: Social[] = [];
  pages: Pages[] = [];
  email: Email[] = [];
  call: Call[] = [];

  ngOnInit(): void {
    this.getData();
  }

  getData() {
    this.request.getData<Social[]>(environment.social.get).subscribe(
      (item) => {
        this.soc = item;
      },
      (e) => {
        console.log('error');
        console.log(e);
      }
    );
    this.request.getData<Pages[]>(environment.footerPage.get).subscribe(
      (item) => {
        this.pages = item;
      },
      (e) => {
        console.log('error');
        console.log(e);
      }
    );
    this.request.getData<Email[]>(environment.email.get).subscribe(
      (item) => {
        this.email = item;
      },
      (e) => {
        console.log('error');
        console.log(e);
      }
    );
    this.request.getData<Call[]>(environment.call.get).subscribe(
      (item) => {
        this.call = item;
      },
      (e) => {
        console.log('error');
        console.log(e);
      }
    );
  }
}
