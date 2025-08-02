import { Component } from '@angular/core';
import { HowEngComponent } from "../how-eng/how-eng.component";
import { DynamicHostComponent } from "../dynamic-host/dynamic-host.component";

@Component({
  selector: 'app-engineering-main',
  imports: [HowEngComponent, DynamicHostComponent],
  templateUrl: './engineering-main.component.html',
  styleUrl: './engineering-main.component.css'
})
export class EngineeringMainComponent {

}
