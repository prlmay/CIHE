import { Component } from '@angular/core';
import { FaqHeroComponent } from "../../component/faq-hero/faq-hero.component";
import { FaqMainComponent } from "../../component/faq-main/faq-main.component";

@Component({
  selector: 'app-faq',
  imports: [FaqHeroComponent, FaqMainComponent],
  templateUrl: './faq.component.html',
  styleUrl: './faq.component.css'
})
export class FaqComponent {

}
