import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import {CdkAccordionModule} from '@angular/cdk/accordion';
import { MainBlockForm } from '../../models/main-block-form';
import { environment } from '../../../environments/environment.development';
import { RequestService } from '../../services/request.service';
import { TranslateModule } from '@ngx-translate/core';


@Component({
  selector: 'app-faq-main',
  imports: [CommonModule,CdkAccordionModule,TranslateModule],
  templateUrl: './faq-main.component.html',
  styleUrl: './faq-main.component.css'
})
export class FaqMainComponent  implements OnInit{
  // items = ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5'];
  items: MainBlockForm[] = []
  expandedIndex = 0;

    constructor(private request: RequestService) {}

    ngOnInit(): void {
      this.getData();
    }
  
    getData() {
      this.request.getData<MainBlockForm[]>(environment.faqLeft.get).subscribe(
        (item) => {
          this.items = item;
        },
        (e) => {
          console.log('error');
          console.log(e);
        }
      );
    }
}
