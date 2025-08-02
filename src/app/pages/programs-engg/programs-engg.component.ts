import { Component } from '@angular/core';
import { EngineeringHeroComponent } from "../../component/engineering-hero/engineering-hero.component";
import { EngineeringMainComponent } from "../../component/engineering-main/engineering-main.component";

@Component({
  selector: 'app-programs-engg',
  imports: [EngineeringHeroComponent, EngineeringMainComponent],
  templateUrl: './programs-engg.component.html',
  styleUrl: './programs-engg.component.css'
})
export class ProgramsEnggComponent {

}
