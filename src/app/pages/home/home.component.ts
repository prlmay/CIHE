import { Component } from '@angular/core';
import { HomeHeroComponent } from "../../component/home-hero/home-hero.component";
import { HomeAcademicComponent } from "../../component/home-academic/home-academic.component";
import { HomeScholarshipComponent } from '../../component/home-scholarship/home-scholarship.component';
import { HomeMessageComponent } from '../../component/home-message/home-message.component';
import { HomeCareerComponent } from '../../component/home-career/home-career.component';
import { HomeStriveComponent } from '../../component/home-strive/home-strive.component';
import { HomeImagesComponent } from '../../component/home-images/home-images.component';

@Component({
  selector: 'app-home',
  imports: [HomeHeroComponent,
  HomeImagesComponent, HomeMessageComponent,
    HomeCareerComponent, HomeScholarshipComponent, 
    HomeStriveComponent , HomeAcademicComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  
}
