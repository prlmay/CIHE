import { Component } from '@angular/core';
import { ProffStudyHeroComponent } from "../../component/proff-study-hero/proff-study-hero.component";
import { ProffStudyMainComponent } from "../../component/proff-study-main/proff-study-main.component";

@Component({
  selector: 'app-professional-study',
  imports: [ProffStudyHeroComponent, ProffStudyMainComponent],
  templateUrl: './professional-study.component.html',
  styleUrl: './professional-study.component.css'
})
export class ProfessionalStudyComponent {

}
