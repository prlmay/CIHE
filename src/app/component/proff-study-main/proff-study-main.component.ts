import { Component } from '@angular/core';
import { HowToApplyComponent } from "../how-to-apply/how-to-apply.component";
import { DynamicHostComponent } from "../dynamic-host/dynamic-host.component";

@Component({
  selector: 'app-proff-study-main',
  imports: [HowToApplyComponent, DynamicHostComponent],
  templateUrl: './proff-study-main.component.html',
  styleUrl: './proff-study-main.component.css'
})
export class ProffStudyMainComponent {

  p:string = 'proff-how.p'
  p2: string ='proff-how.p2'
  p3: string = 'proff-how.p3'

}
