import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { RequestService } from '../../services/request.service';
import { environment } from '../../../environments/environment.development';
import { StriveBlocks } from '../../models/strive-blocks';
import { ButtonComponent } from "../button/button.component";
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-strive',
  imports: [CommonModule, ButtonComponent,
    TranslateModule
  ],
  templateUrl: './home-strive.component.html',
  styleUrl: './home-strive.component.css',
})
export class HomeStriveComponent implements OnInit {
  content: string = 'home-strive.content'
  constructor(private request: RequestService) {}

  strive: StriveBlocks[] = [];
  
  ngOnInit(): void {
    this.getData();
  }
  
  getData() {
    this.request
      .getData<StriveBlocks[]>(environment.striveBlocks.get)
      .subscribe(
        (item) => {
          this.strive = item;
        },
        (e) => {
          console.log('error');
          console.log(e);
        }
      );
  }
}
