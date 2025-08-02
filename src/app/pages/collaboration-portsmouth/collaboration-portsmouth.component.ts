import { Component } from '@angular/core';
import { CollabPortsmouthHeroComponent } from "../../component/collab-portsmouth-hero/collab-portsmouth-hero.component";
import { CollabPortsmouthMainComponent } from "../../component/collab-portsmouth-main/collab-portsmouth-main.component";

@Component({
  selector: 'app-collaboration-portsmouth',
  imports: [CollabPortsmouthHeroComponent, CollabPortsmouthMainComponent],
  templateUrl: './collaboration-portsmouth.component.html',
  styleUrl: './collaboration-portsmouth.component.css'
})
export class CollaborationPortsmouthComponent {

}
