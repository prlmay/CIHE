import { Component, EventEmitter, Output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonComponent } from "../button/button.component";
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-hero',
  standalone: true,
  imports: [ ButtonComponent, TranslateModule],
  templateUrl: './home-hero.component.html',
  styleUrl: './home-hero.component.css'
})
export class HomeHeroComponent {
  content: string = 'home-hero-btn.content'
  // @Output() buttonClick = new EventEmitter<void>()

  // onClick(): void {
  //   this.buttonClick.emit()
  // }
}
