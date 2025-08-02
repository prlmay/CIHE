import { Component } from '@angular/core';
import { MainBlockFormComponent } from "../main-block-form/main-block-form.component";
import { CommonModule } from '@angular/common';
import { MainBlockForm } from '../../models/main-block-form';
import { HowToApplyComponent } from "../how-to-apply/how-to-apply.component";
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-doctoral-main',
  imports: [
    MainBlockFormComponent, CommonModule, 
    HowToApplyComponent, TranslateModule
  ],
  templateUrl: './doctoral-main.component.html',
  styleUrl: './doctoral-main.component.css'
})
export class DoctoralMainComponent {
  p: string= 'doctoral-how.p'
  p2: string= 'doctoral-how.p2'
  blocks: MainBlockForm[] = [
      {
        id: 1,
        title: "doctoral-main.title1",
        description: "doctoral-main.description1"
      },
      {
        id: 2,
        title: "doctoral-main.title2",
        description: "doctoral-main.description2"
      },
      {
        id: 3,
        title: "doctoral-main.title3",
        description: "doctoral-main.description3"
      },
      {
        id: 4,
        title: "doctoral-main.title4",
        description: "doctoral-main.description4"
      },
      {
        id: 5,
        title: "doctoral-main.title5",
        description: "doctoral-main.description5"
      },
      {
        id: 6,
        title: "doctoral-main.title6",
        description: "doctoral-main.description6"
      }
    ]
}
