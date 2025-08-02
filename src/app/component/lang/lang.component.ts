import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-lang',
  imports: [CommonModule],
  templateUrl: './lang.component.html',
  styleUrl: './lang.component.css'
})
export class LangComponent {

  constructor(private translate: TranslateService ) {}

  isLangDropdownOpen: boolean = false;
  selectedLanguage: string = 'Eng';
  languages: string[] = ['Eng', 'Ger', 'RU'];

  toggleLangDropdown() {
    this.isLangDropdownOpen = !this.isLangDropdownOpen;
  }

  selectLanguage(lang: string) {
    this.selectedLanguage = lang;
    this.isLangDropdownOpen = false;
    let lng = lang == 'Eng' ? 'en' : lang == 'Ger' ? 'ger' :'ru'
    this.translate.use(lng);
    document.documentElement.lang = lng; 
  }
}
