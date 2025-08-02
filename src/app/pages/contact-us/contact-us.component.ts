import { Component } from '@angular/core';
import { ContactHeroComponent } from '../../component/contact-hero/contact-hero.component';
import { ContactMainComponent } from '../../component/contact-main/contact-main.component';

@Component({
  selector: 'app-contact-us',
  imports: [ContactHeroComponent,ContactMainComponent],
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.css'
})
export class ContactUsComponent {

}
