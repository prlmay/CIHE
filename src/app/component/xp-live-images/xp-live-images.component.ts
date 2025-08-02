import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { RequestService } from '../../services/request.service';
import { HomeImages } from '../../models/home-images';
import { environment } from '../../../environments/environment.development';

@Component({
  selector: 'app-xp-live-images',
  imports: [CommonModule],
  templateUrl: './xp-live-images.component.html',
  styleUrl: './xp-live-images.component.css'
})
export class XpLiveImagesComponent implements OnInit {
   constructor(private request: RequestService) {}
    images: HomeImages[] = [];
    
  
    ngOnInit(): void {
      this.getData();
    }
  
    getData() {
      this.request.getData<HomeImages[]>(environment.xpLiveImg.get).subscribe(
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
