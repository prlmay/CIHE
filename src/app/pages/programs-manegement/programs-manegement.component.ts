import { Component } from '@angular/core';
import { ManegementHeroComponent } from "../../component/manegement-hero/manegement-hero.component";
import { ManegementMainComponent } from "../../component/manegement-main/manegement-main.component";

@Component({
  selector: 'app-programs-manegement',
  imports: [ManegementHeroComponent, ManegementMainComponent],
  templateUrl: './programs-manegement.component.html',
  styleUrl: './programs-manegement.component.css'
})
export class ProgramsManegementComponent {

}
