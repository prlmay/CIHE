import { Component, Input } from '@angular/core';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-how-to-apply',
  imports: [TranslateModule],
  templateUrl: './how-to-apply.component.html',
  styleUrl: './how-to-apply.component.css'
})
export class HowToApplyComponent {
  @Input() p: string = '';
  @Input() p2: string = '';
  @Input() p3: string = ''
}
