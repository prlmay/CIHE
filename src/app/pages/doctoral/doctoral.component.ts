import { Component } from '@angular/core';
import { DoctoralHeroComponent } from "../../component/doctoral-hero/doctoral-hero.component";
import { DoctoralMainComponent } from "../../component/doctoral-main/doctoral-main.component";

@Component({
  selector: 'app-doctoral',
  imports: [DoctoralHeroComponent, DoctoralMainComponent],
  templateUrl: './doctoral.component.html',
  styleUrl: './doctoral.component.css'
})
export class DoctoralComponent {

}
