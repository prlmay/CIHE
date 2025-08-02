import { Component } from '@angular/core';
import { XpLiveHeroComponent } from "../../component/xp-live-hero/xp-live-hero.component";
import { XpLiveMainComponent } from "../../component/xp-live-main/xp-live-main.component";

@Component({
  selector: 'app-collaboration-xp-live',
  imports: [XpLiveHeroComponent, XpLiveMainComponent],
  templateUrl: './collaboration-xp-live.component.html',
  styleUrl: './collaboration-xp-live.component.css'
})
export class CollaborationXpLiveComponent {

}
