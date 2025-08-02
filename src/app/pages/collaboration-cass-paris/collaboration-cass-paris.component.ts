import { Component } from '@angular/core';
import { CassParisMainComponent } from "../../component/cass-paris-main/cass-paris-main.component";
import { CassParisHeroComponent } from "../../component/cass-paris-hero/cass-paris-hero.component";
import { HowParisComponent } from "../../component/how-paris/how-paris.component";

@Component({
  selector: 'app-collaboration-cass-paris',
  imports: [CassParisMainComponent, CassParisHeroComponent, HowParisComponent],
  templateUrl: './collaboration-cass-paris.component.html',
  styleUrl: './collaboration-cass-paris.component.css'
})
export class CollaborationCassParisComponent {

}
