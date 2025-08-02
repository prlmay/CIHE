import { Component, OnInit } from '@angular/core';
import { HowParis } from '../../models/how-paris';
import { RequestService } from '../../services/request.service';
import { environment } from '../../../environments/environment.development';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-how-eng',
  imports: [CommonModule,TranslateModule],
  templateUrl: './how-eng.component.html',
  styleUrl: './how-eng.component.css'
})
export class HowEngComponent implements OnInit {
   block: HowParis[] = []
  
    constructor(private request: RequestService){}
    ngOnInit(): void {
      this.getData()
    }
     getData() {
        this.request.getData<HowParis[]>(environment.howEng.get).subscribe(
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
