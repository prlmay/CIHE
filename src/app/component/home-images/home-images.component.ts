import { Component, OnInit } from '@angular/core';
import { HomeImages } from '../../models/home-images';
import { environment } from '../../../environments/environment.development';
import { RequestService } from '../../services/request.service';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';

@Component({
  selector: 'app-home-images',
  imports: [CommonModule, TranslateModule],
  templateUrl: './home-images.component.html',
  styleUrl: './home-images.component.css'
})
export class HomeImagesComponent implements OnInit {
    constructor(private request: RequestService) {}
  images: HomeImages[] = [];

  ngOnInit(): void {
    this.getData();
  }

  getData() {
    this.request.getData<HomeImages[]>(environment.homeImages.get).subscribe(
      (item) => {
        this.images = item;
      },
      (e) => {
        console.log('error');
        console.log(e);
      }
    );
  }
}
