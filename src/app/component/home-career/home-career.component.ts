import { Component } from '@angular/core';
import { ButtonComponent } from "../button/button.component";
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-career',
  imports: [ButtonComponent,TranslateModule],
  templateUrl: './home-career.component.html',
  styleUrl: './home-career.component.css'
})
export class HomeCareerComponent {
  content1: string = 'home-career-btn.content1'
  content2: string = 'home-career-btn.content2'
}
