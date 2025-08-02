import { Component, OnInit } from '@angular/core';
import { RequestService } from '../../services/request.service';
import { HomeAcademicDescription } from '../../models/home-academic';
import { environment } from '../../../environments/environment.development';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-academic',
  imports: [CommonModule,
    TranslateModule
  ],
  templateUrl: './home-academic.component.html',
  styleUrl: './home-academic.component.css',
})
export class HomeAcademicComponent implements OnInit {
  constructor(private request: RequestService) {}

  academic: HomeAcademicDescription[] = [];
  ngOnInit(): void {
    this.getData();
  }

  getData() {
    this.request
      .getData<HomeAcademicDescription[]>(
        environment.homeAcademicDescription.get
      )
      .subscribe(
        (item) => {
          this.academic = item;
        },
        (e) => {
          console.log('error');
          console.log(e);
        }
      );
  }
}
