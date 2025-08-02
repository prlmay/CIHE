import { Component } from '@angular/core';
import { HowToApplyComponent } from "../how-to-apply/how-to-apply.component";
import { DynamicHostComponent } from "../dynamic-host/dynamic-host.component";

@Component({
  selector: 'app-manegement-main',
  imports: [HowToApplyComponent, DynamicHostComponent],
  templateUrl: './manegement-main.component.html',
  styleUrl: './manegement-main.component.css'
})
export class ManegementMainComponent {
 p: string = 'manegement-how.p'
 p2: string = 'manegement-how.p2'
 p3: string = 'manegement-how.p3'
}
