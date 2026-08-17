import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Store } from '@ngrx/store';
import { Router } from '@angular/router';
import { enrollInCourse } from '../../store/enrollment/enrollment.actions';

@Component({
  selector: 'app-enrollment-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './enrollment-form.html',
  styleUrl: './enrollment-form.css'
})
export class EnrollmentFormComponent {
  studentName = '';
  studentEmail = '';
  courseId: number | null = null;
  preferredSemester = '';
  agreeToTerms = false;
  submitted = false;

  constructor(private store: Store, private router: Router) {}

  onSubmit(form: NgForm): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    // Save student details to localStorage
    localStorage.setItem('studentName', this.studentName);
    localStorage.setItem('studentEmail', this.studentEmail);

    // Dispatch enrollment action to store
    if (this.courseId !== null) {
      this.store.dispatch(enrollInCourse({ courseId: this.courseId }));

      // Navigate to student profile to see enrolled courses
      this.router.navigate(['/profile']);
    }

    this.submitted = true;
  }
}
