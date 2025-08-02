import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-hero',
  imports: [CommonModule],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.css'
})
export class HeroComponent {
  @Input() background: 'double-degree' | 'doctoral' | 'faq' | 'enggineering' | 'medicine' | 'law' | 'management' | 'professional-study' | 'contact' | 'xp-live' | 'portsmouth' | 'cass-paris' = 'double-degree'
  @Input() title: 'ENHANCE YOUR COMPETITIVE POWER BY 2X' | '' = 'ENHANCE YOUR COMPETITIVE POWER BY 2X'
}
