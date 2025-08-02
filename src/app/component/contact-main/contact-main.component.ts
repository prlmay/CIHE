import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormComponent } from '../form/form.component';
import { RequestService } from '../../services/request.service';
import { ContactUs } from '../../models/contact-us';
import { environment } from '../../../environments/environment.development';
import { RouterLink } from '@angular/router';
import { Social } from '../../models/social';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-contact-main',
  imports: [CommonModule,FormComponent, RouterLink, TranslateModule],
  templateUrl: './contact-main.component.html',
  styleUrl: './contact-main.component.css'
})
export class ContactMainComponent implements OnInit {

  contact: ContactUs[] = []
  soc: Social[] = []

   constructor(private request: RequestService){ }
   ngOnInit(): void {
     this.getData()
   }
   getData() {
       this.request.getData<ContactUs[]>(environment.contactUs.get).subscribe(
         (item) => {
           this.contact = item;
         },
         (e) => {
           console.log('error');
           console.log(e);
         }
       );
        this.request.getData<Social[]>(environment.contSoc.get).subscribe(
         (item) => {
           this.soc = item;
         },
         (e) => {
           console.log('error');
           console.log(e);
         }
       );
     }
}
