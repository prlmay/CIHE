import { Component, Input, OnInit } from '@angular/core';
import { MainContentBlockComponent } from '../main-content-block/main-content-block.component';
import { MainContentFormComponent } from '../main-content-form/main-content-form.component';
import { RequestService } from '../../services/request.service';
import { MainBlockForm } from '../../models/main-block-form';
import { MainContForm, MainContForms } from '../../models/main-cont-form';
import { environment } from '../../../environments/environment.development';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';
import { CarouselModule } from 'primeng/carousel';
import { TagModule } from 'primeng/tag';

@Component({
  selector: 'app-dynamic-host',
  imports: [
    MainContentBlockComponent, MainContentFormComponent, 
    CommonModule, TranslateModule,
     CarouselModule, TagModule
  ],
  templateUrl: './dynamic-host.component.html',
  styleUrl: './dynamic-host.component.css',
})
export class DynamicHostComponent implements OnInit {
  //  @Input() initialTitle: string = 'BACHELOR OF ENGINEERING';
  dynamicTitle: any;

  url: string = '';
  get: any;

  id!: number | undefined;
  responsiveOptions: any[] | undefined;
  data!: any;

  blocks1: MainBlockForm[] = [];
  blocks2: MainContForms[] = [];

  constructor(private request: RequestService, private router: Router) {}

  ngOnInit(): void {
    this.url = this.router.url;

    let findedEnv = Object.entries(environment).find(
      ([key, value]) => key == this.url.slice(1)
    );
    
    this.get = findedEnv?.[1].get;
    this.getData();

    this.responsiveOptions = [
      {
        breakpoint: '1700px',
        numVisible: 5,
        numScroll: 1,
      },
      {
        breakpoint: '1550px',
        numVisible: 4,
        numScroll: 1,
      },
      {
        breakpoint: '1255px',
        numVisible: 3,
        numScroll: 1,
      },
      {
        breakpoint: '1055px',
        numVisible: 2,
        numScroll: 1,
      },
      {
        breakpoint: '890px',
        numVisible: 2,
        numScroll: 1,
      },
      {
        breakpoint: '500px',
        numVisible: 1,
        numScroll: 1,
      },
    ];
  }

  getData() {
    this.request
      .getData<MainBlockForm[]>(this.get)
      .subscribe(
        (item: any) => {
          this.blocks1 = item.category;
          this.blocks2 = item.description[0].content;
          
          this.id = this.blocks1[0].id;
          this.data = item;

          this.dynamicTitle = this.blocks1[0]?.mainTitle ;
          
        },
        (e) => {
          console.log('error');
          console.log(e);
        }
      );
  }
  
  changeDescription(id: any) {
    this.id = id;

    let selectedItem = this.blocks1.find(item => item.id === id);
    if (selectedItem) {
      this.dynamicTitle = selectedItem.mainTitle;
    }

    let findedItem = this.data.description.find(
      (el: any) => el.categoryId === id
    );
    this.blocks2 = findedItem.content;
  }
}
