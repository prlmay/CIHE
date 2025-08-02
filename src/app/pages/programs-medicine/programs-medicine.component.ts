import { Component } from '@angular/core';
import { MedicineHeroComponent } from "../../component/medicine-hero/medicine-hero.component";
import { MedicineMainComponent } from "../../component/medicine-main/medicine-main.component";

@Component({
  selector: 'app-programs-medicine',
  imports: [MedicineHeroComponent, MedicineMainComponent],
  templateUrl: './programs-medicine.component.html',
  styleUrl: './programs-medicine.component.css'
})
export class ProgramsMedicineComponent {

}
