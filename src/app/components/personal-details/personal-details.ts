import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-personal-details',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './personal-details.html',
  styleUrl: './personal-details.css'
})
export class PersonalDetails {
  @Output() personalChanged = new EventEmitter<any>();

  model = {
    fullName: '',
    email: '',
    phone: '',
    summary: ''
  };

  onChange() {
    this.personalChanged.emit(this.model);
  }
}