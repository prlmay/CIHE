import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { FooterComponent } from './component/footer/footer.component';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { HeaderComponent } from "./component/header/header.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet, FooterComponent, 
    TranslateModule, HeaderComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {

   constructor(private translate: TranslateService) {
    this.translate.addLangs(['ger', 'en', 'ru']);
    this.translate.setDefaultLang('en');
  }

  title = 'CIHE';

}
