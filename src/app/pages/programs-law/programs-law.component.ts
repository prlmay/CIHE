import { Component } from '@angular/core';
import { LawMainComponent } from "../../component/law-main/law-main.component";
import { LawHeroComponent } from "../../component/law-hero/law-hero.component";

@Component({
  selector: 'app-programs-law',
  imports: [LawMainComponent, LawHeroComponent],
  templateUrl: './programs-law.component.html',
  styleUrl: './programs-law.component.css'
})
export class ProgramsLawComponent {

}
