import { Component } from '@angular/core';
import { PersonalDetails } from './components/personal-details/personal-details';
import { EducationForm } from './components/education-form/education-form';
import { CvPreview } from './components/cv-preview/cv-preview';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [PersonalDetails, EducationForm, CvPreview],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  personalData = {
    fullName: '',
    email: '',
    phone: '',
    summary: ''
  };

  educationList: any[] = [];

  updatePersonalData(data: any) {
    this.personalData = { ...data };
  }

  updateEducationList(list: any[]) {
    this.educationList = [...list];
  }
}