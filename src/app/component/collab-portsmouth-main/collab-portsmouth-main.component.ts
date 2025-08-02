import { Component } from '@angular/core';
import { HowToApplyComponent } from "../how-to-apply/how-to-apply.component";
import { MainContentBlockComponent } from "../main-content-block/main-content-block.component";
import { CommonModule } from '@angular/common';
import { MainContForm, MainContForms } from '../../models/main-cont-form';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-collab-portsmouth-main',
  imports: [HowToApplyComponent, MainContentBlockComponent, CommonModule, TranslateModule],
  templateUrl: './collab-portsmouth-main.component.html',
  styleUrl: './collab-portsmouth-main.component.css'
})
export class CollabPortsmouthMainComponent {
  p:string = 'portsmouth-how.p'
  p2: string = 'portsmouth-how.p2'


  blocks: MainContForms[] = [
    {
        id: 1,
        title: "portsmouth-main.title1",
        lists: ["portsmouth-main.descript1"]
      },
      {
        id: 2,
        title: "portsmouth-main.title2",
        lists: [
          "portsmouth-main.descript2"
        ]
      },
      {
        id: 3,
        title: "portsmouth-main.title3",
        lists: [
          "portsmouth-main.descript3"
        ]
      },
      {
        id: 4,
        title: "portsmouth-main.title4",
        lists:[ 
          "portsmouth-main.descript4_1",
          "portsmouth-main.descript4_2",
          "portsmouth-main.descript4_3",
          "portsmouth-main.descript4_4"
        ]
      },
      {
        id: 5,
        title: "portsmouth-main.title5",
        lists: [
          "portsmouth-main.descript5"
        ]
      },
      {
        id: 6,
        title: "portsmouth-main.title6",
        lists: [
          "portsmouth-main.descript6"
        ]
      }
  ]
}
