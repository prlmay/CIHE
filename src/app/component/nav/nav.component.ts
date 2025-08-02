import {
  Component,
  HostListener,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
} from '@angular/core';
import {
  Router,
  NavigationStart,
  RouterLinkActive,
  ActivatedRoute,
} from '@angular/router';
import { filter } from 'rxjs/operators';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Nav } from '../../models/nav';
import { RequestService } from '../../services/request.service';
import { environment } from '../../../environments/environment.development';
import { HttpClientModule } from '@angular/common/http';
import { MatTreeModule } from '@angular/material/tree';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { NestedTreeControl } from '@angular/cdk/tree';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    HttpClientModule,
    RouterLinkActive,
    MatTreeModule,
    MatButtonModule,
    MatIconModule,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,

  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css',
  providers: [RequestService],
})
export class NavComponent {
  navId: number = -1;
  activeLink: string = '';
  nav: Nav[] = [];
  // selectedPage: Nav = {};
  isPageDropdownOpen: boolean = false;

  constructor(
    private router: Router,
    private request: RequestService,
    private route: ActivatedRoute,
    private change: ChangeDetectorRef
  ) {
    this.router.events
      .pipe(filter((event) => event instanceof NavigationStart))
      .subscribe(() => {
        this.navId = -1;
        this.activeLink = this.router.url;
      });
  }

  childrenAccessor = (node: Nav) => node.child ?? [];

  ngOnInit(): void {
    this.getData();

  }

  getData() {
    this.request.getData<Nav[]>(environment.nav.get).subscribe(

      (item) => {
        this.nav = item;
        this.change.detectChanges()
      },
      (e) => {
        console.log('error');
        console.log(e);
      }
    );
  }

  hasChild = (_: number, node: Nav) => !!node.child && node.child.length > 0;
  isActive(link: string): boolean {
    return this.activeLink === link;
  }

  pageDropdown(id: any) {
    this.navId = this.navId === id ? -1 : id;
  }

  closeDropdownOnNavigation() {
    this.navId = -1;
  }

  @HostListener('document:click', ['$event'])
  onClick(event: MouseEvent) {
    if (!(event.target as HTMLElement).closest('nav')) {
      this.navId = -1;
    }
  }
  togglePageDropdown() {
    this.isPageDropdownOpen = !this.isPageDropdownOpen;
    if (this.isPageDropdownOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
  }
  closeMenu() {
    this.isPageDropdownOpen = false;
    document.body.style.overflow = 'auto';
  }
  selectPages(page: Nav) {
    // this.selectedPage = page;
    this.isPageDropdownOpen = false;
  }
}
