import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MainContForms } from '../../models/main-cont-form';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-main-content-block',
  imports: [CommonModule,TranslateModule],
  templateUrl: './main-content-block.component.html',
  styleUrl: './main-content-block.component.css'
})
export class MainContentBlockComponent {
  @Input() blockData!: MainContForms
}
