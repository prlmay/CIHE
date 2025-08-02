import { Component } from '@angular/core';
import { HowToApplyComponent } from "../how-to-apply/how-to-apply.component";
import { DynamicHostComponent } from "../dynamic-host/dynamic-host.component";

@Component({
  selector: 'app-medicine-main',
  imports: [HowToApplyComponent, DynamicHostComponent],
  templateUrl: './medicine-main.component.html',
  styleUrl: './medicine-main.component.css'
})
export class MedicineMainComponent {
  p: string = 'medicine-how.p'
  p2: string = 'medicine-how.p2'
  p3: string = 'medicine-how.p3'
}
