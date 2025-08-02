import { Component } from '@angular/core';
import { DoubleDegreeHeroComponent } from "../../component/double-degree-hero/double-degree-hero.component";
import { DoubleDegreeOfferingComponent } from "../../component/double-degree-offering/double-degree-offering.component";
import { HeroComponent } from "../../component/hero/hero.component";

@Component({
  selector: 'app-double-degree',
  imports: [DoubleDegreeHeroComponent, DoubleDegreeOfferingComponent, HeroComponent],
  templateUrl: './double-degree.component.html',
  styleUrl: './double-degree.component.css'
})
export class DoubleDegreeComponent {

}
