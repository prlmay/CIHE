import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RequestService } from '../../services/request.service';
import { Scholarship } from '../../models/scholarship';
import { environment } from '../../../environments/environment.development';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-scholarship',
  imports: [CommonModule,TranslateModule],
  templateUrl: './home-scholarship.component.html',
  styleUrl: './home-scholarship.component.css'
})
export class HomeScholarshipComponent implements OnInit {

  constructor(private request: RequestService){ }

  scholarship: Scholarship[] =[]
  
   ngOnInit(): void {
     this.getData();
   }
 
   getData() {
     this.request
       .getData<Scholarship[]>(
         environment.scholarship.get
       )
       .subscribe(
         (item) => {
           this.scholarship = item;
         },
         (e) => {
           console.log('error');
           console.log(e);
         }
       );
   }
}
