import { CommonModule } from '@angular/common';
import { Component, input, Input } from '@angular/core';
import { Router } from '@angular/router';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-button',
  imports: [CommonModule, TranslateModule],
  templateUrl: './button.component.html',
  styleUrl: './button.component.css'
})
export class ButtonComponent {
  @Input() padding: string = '18px'
  @Input() buttonText: string = ''
  @Input() navigateTo: string = ''
  @Input() buttonType: 'primary' | 'secondary' | 'submit' = 'primary'
  @Input() arrow: boolean =false

  constructor(private router: Router) {}

  // goContact():void {
  //   this.router.navigate(['/contact'])
  // }
  
  navigate(): void {
    if(this.navigateTo){
      this.router.navigate([this.navigateTo])
    }
  }
  get paddingStyle() {
    return {
      'top': this.padding
    }
  }
}
