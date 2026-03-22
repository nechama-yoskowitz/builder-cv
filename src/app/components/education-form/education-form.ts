import { Component, EventEmitter, Output, inject } from '@angular/core';
import {
  FormArray,
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
  AbstractControl
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-education-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './education-form.html',
  styleUrl: './education-form.css'
})
export class EducationForm {
  @Output() educationChanged = new EventEmitter<any[]>();

  private fb = inject(FormBuilder);

  educationForm = this.fb.group({
    educationItems: this.fb.array([this.createEducationItem()])
  });

  get educationItems(): FormArray {
    return this.educationForm.get('educationItems') as FormArray;
  }

  createEducationItem(): FormGroup {
    return this.fb.group(
      {
        institution: ['', Validators.required],
        degreeType: ['', Validators.required],
        fieldOfStudy: ['', Validators.required],
        startDate: ['', Validators.required],
        endDate: [''],
        status: ['סיימתי', Validators.required],
        gradeAverage: [null, [Validators.required, Validators.min(0), Validators.max(100)]],
        courses: this.fb.array([this.fb.control('', Validators.required)]),
        excellence: [false],
        description: ['', Validators.required]
      },
      { validators: this.dateValidator }
    );
  }

  getCourses(index: number): FormArray {
    return this.educationItems.at(index).get('courses') as FormArray;
  }

  addEducationItem() {
    this.educationItems.push(this.createEducationItem());
    this.emitData();
  }

  removeEducationItem(index: number) {
    if (this.educationItems.length > 1) {
      this.educationItems.removeAt(index);
      this.emitData();
    }
  }

  addCourse(educationIndex: number) {
    this.getCourses(educationIndex).push(this.fb.control('', Validators.required));
    this.emitData();
  }

  removeCourse(educationIndex: number, courseIndex: number) {
    const courses = this.getCourses(educationIndex);
    if (courses.length > 1) {
      courses.removeAt(courseIndex);
      this.emitData();
    }
  }

  onStatusChange(index: number) {
    const item = this.educationItems.at(index);
    const status = item.get('status')?.value;
    const endDate = item.get('endDate');

    if (status === 'לומדת כרגע') {
      endDate?.clearValidators();
      endDate?.setValue('');
    } else {
      endDate?.setValidators([Validators.required]);
    }

    endDate?.updateValueAndValidity();
    this.emitData();
  }

  dateValidator(control: AbstractControl) {
    const start = control.get('startDate')?.value;
    const end = control.get('endDate')?.value;
    const status = control.get('status')?.value;

    if (status === 'לומדת כרגע') {
      return null;
    }

    if (start && end && new Date(end) <= new Date(start)) {
      return { invalidDateRange: true };
    }

    if (!end && status !== 'לומדת כרגע') {
      return { endDateRequired: true };
    }

    return null;
  }

  emitData() {
    this.educationChanged.emit(this.educationForm.value.educationItems as any[]);
  }
}