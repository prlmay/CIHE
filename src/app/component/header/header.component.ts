import { Component } from '@angular/core';
import { NavComponent } from "../nav/nav.component";
import { LogoComponent } from "../logo/logo.component";
import { LangComponent } from "../lang/lang.component";

@Component({
  selector: 'app-header',
  imports: [NavComponent, LogoComponent, LangComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

}
