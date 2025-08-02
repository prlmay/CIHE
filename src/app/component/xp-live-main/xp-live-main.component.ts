import { Component } from '@angular/core';
import { HowToApplyComponent } from '../how-to-apply/how-to-apply.component';
import { XpLiveImagesComponent } from '../xp-live-images/xp-live-images.component';
import { CommonModule } from '@angular/common';
import { MainBlockFormComponent } from '../main-block-form/main-block-form.component';
import { MainContentBlockComponent } from '../main-content-block/main-content-block.component';
import { MainContForm, MainContForms } from '../../models/main-cont-form';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-xp-live-main',
  imports: [
    HowToApplyComponent,
    XpLiveImagesComponent,
    CommonModule,
    MainContentBlockComponent,
    TranslateModule
  ],
  templateUrl: './xp-live-main.component.html',
  styleUrl: './xp-live-main.component.css',
})
export class XpLiveMainComponent {
  
  p: string = 'xp-how.p'
  p2:string = 'xp-how.p2'
  p3:string = 'xp-how.p3'
  
  blocks: MainContForms[] = [
    {
      id: 1,
      title: 'xp-live-main.title1',
      lists: [
        'xp-live-main.descriotion1',
      ],
    },
    {
      id: 2,
      title: 'xp-live-main.title2',
      lists: [
        'xp-live-main.descriotion2_1',
        'xp-live-main.descriotion2_2',
      ],
    },
    {
      id: 3,
      title: 'xp-live-main.title3',
      lists: [
        'xp-live-main.descriotion3_1',
        'xp-live-main.descriotion3_2',
        'xp-live-main.descriotion3_3',
      ],
    },
    {
      id: 4,
      title: 'xp-live-main.title4',
      lists: [
        'xp-live-main.descriotion4',
      ],
    },
  ];
}
