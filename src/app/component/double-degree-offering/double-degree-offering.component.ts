import { Component } from '@angular/core';
import { MainBlockFormComponent } from "../main-block-form/main-block-form.component";
import { CommonModule } from '@angular/common';
import { MainBlockForm } from '../../models/main-block-form';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-double-degree-offering',
  imports: [MainBlockFormComponent,CommonModule, TranslateModule],
  templateUrl: './double-degree-offering.component.html',
  styleUrl: './double-degree-offering.component.css'
})
export class DoubleDegreeOfferingComponent {
  blocks: MainBlockForm[] = [
    {
      id: 1,
      title: "double-degree-main.title1",
      description: "double-degree-main.description1"
    },
    {
      id: 2,
      title: "double-degree-main.title2",
      description: "double-degree-main.description2"
    },
    {
      id: 3,
      title: "double-degree-main.title3",
      description: "double-degree-main.description3"
    },
    {
      id: 4,
      title: "double-degree-main.title4",
      description: "double-degree-main.description4"
    },
    {
      id: 5,
      title: "double-degree-main.title5",
      description: "double-degree-main.description5"
    },
    {
      id: 6,
      title: "double-degree-main.title6",
      description: "double-degree-main.description6"
    }
  ]
}
