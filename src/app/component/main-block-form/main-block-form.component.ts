import { CommonModule } from '@angular/common';
import { Component, Input, OnInit } from '@angular/core';
import { RequestService } from '../../services/request.service';
import { MainBlockForm } from '../../models/main-block-form';
import { environment } from '../../../environments/environment.development';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-main-block-form',
  imports: [CommonModule, TranslateModule],
  templateUrl: './main-block-form.component.html',
  styleUrl: './main-block-form.component.css'
})
export class MainBlockFormComponent {
  @Input() image: 'tv' | 'book' = 'tv'
  @Input() blockData!: MainBlockForm; 

  // tv: string = "../../../assets/images/degree-off-1_1.png"
  // book: string = "../../../assets/images/degree-off-1_2.png"
}
