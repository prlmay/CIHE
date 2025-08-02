import { Component, Input } from '@angular/core';
import { MainBlockForm } from '../../models/main-block-form';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-main-content-form',
  imports: [CommonModule, TranslateModule  ],
  templateUrl: './main-content-form.component.html',
  styleUrl: './main-content-form.component.css'
})
export class MainContentFormComponent {
  
  @Input() active: boolean = false
  @Input() blockData!: MainBlockForm

}
