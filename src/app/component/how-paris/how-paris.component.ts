import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { HowParis } from '../../models/how-paris';
import { RequestService } from '../../services/request.service';
import { environment } from '../../../environments/environment.development';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-how-paris',
  imports: [
    CommonModule,
    RouterLink,
    TranslateModule
  ],
  templateUrl: './how-paris.component.html',
  styleUrl: './how-paris.component.css'
})
export class HowParisComponent implements OnInit {

  block: HowParis[] = []

  constructor(private request: RequestService){}
  ngOnInit(): void {
    this.getData()
  }
   getData() {
      this.request.getData<HowParis[]>(environment.howParis.get).subscribe(
        (item) => {
          this.block = item;
        },
        (e) => {
          console.log('error');
          console.log(e);
        }
      );
    }
}
