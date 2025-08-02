import { Component } from '@angular/core';
import { HowToApplyComponent } from "../how-to-apply/how-to-apply.component";
import { DynamicHostComponent } from "../dynamic-host/dynamic-host.component";

@Component({
  selector: 'app-law-main',
  imports: [HowToApplyComponent, DynamicHostComponent],
  templateUrl: './law-main.component.html',
  styleUrl: './law-main.component.css'
})
export class LawMainComponent {
  p: string = 'law-how.p'
  p2: string = 'law-how.p2'
  p3: string = 'law-how.p3'
}
