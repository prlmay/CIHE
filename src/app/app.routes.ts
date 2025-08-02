import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProfessionalStudyComponent } from './pages/professional-study/professional-study.component';
import { ContactUsComponent } from './pages/contact-us/contact-us.component';
import { DoctoralComponent } from './pages/doctoral/doctoral.component';
import { DoubleDegreeComponent } from './pages/double-degree/double-degree.component';
import { FaqComponent } from './pages/faq/faq.component';
import { ProgramsEnggComponent } from './pages/programs-engg/programs-engg.component';
import { ProgramsManegementComponent } from './pages/programs-manegement/programs-manegement.component';
import { ProgramsMedicineComponent } from './pages/programs-medicine/programs-medicine.component';
import { ProgramsLawComponent } from './pages/programs-law/programs-law.component';
import { CollaborationXpLiveComponent } from './pages/collaboration-xp-live/collaboration-xp-live.component';
import { CollaborationPortsmouthComponent } from './pages/collaboration-portsmouth/collaboration-portsmouth.component';
import { CollaborationCassParisComponent } from './pages/collaboration-cass-paris/collaboration-cass-paris.component';

export const routes: Routes = [
    {
        path: '',
        component: HomeComponent,
        title: 'Home'
    },
    {
        path: 'engineering',
        component: ProgramsEnggComponent,
        title: 'Enggineering'
    },
    {
        path: 'manegement',
        component: ProgramsManegementComponent,
        title: 'Manegement'
    },
    {
        path: 'medicine',
        component:  ProgramsMedicineComponent,
        title: 'Medicine'
    },
    {
        path: 'law',
        component: ProgramsLawComponent,
        title: 'Law'
    },
    {
        path: 'professionalStudy',
        component: ProfessionalStudyComponent,
        title: 'Professional Study'
    },
    {
        path: 'xp-live',
        component: CollaborationXpLiveComponent,
        title: 'XPEDIOLIVES' 
    },
    {
        path: 'portsmouth',
        component: CollaborationPortsmouthComponent,
        title: 'U. OF PORTSMOUTH'
    },
    {
        path: 'cassParis',
        component: CollaborationCassParisComponent,
        title: 'Cass Paris'
    },
    {
        path: 'double-degree',
        component: DoubleDegreeComponent,
        title: 'Double Degree'
    },
    {
        path: 'doctoral',
        component: DoctoralComponent,
        title: 'Doctoral'
    },
    {
        path: 'faq',
        component: FaqComponent,
        title: 'FAQ'
    },
    {
        path: 'contact',
        component: ContactUsComponent,
        title: 'Contact Us'
    },
];
