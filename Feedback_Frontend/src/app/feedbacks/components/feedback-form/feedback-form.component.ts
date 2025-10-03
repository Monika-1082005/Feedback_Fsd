import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-feedback-form',
  standalone: false,
  templateUrl: './feedback-form.component.html',
  styleUrls: ['./feedback-form.component.css'],
})
export class FeedbackFormComponent {
  successMessage: string = '';
  feedbackForm: FormGroup;
  categories = [
    'Health & Safety',
    'Food & Beverages',
    'Event Organization',
    'Facilities',
  ];

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.feedbackForm = this.fb.group({
      category: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]],
      rating: [0, [Validators.required, Validators.min(1)]],
    });
  }

  get rating(): number {
    return this.feedbackForm.get('rating')?.value || 0;
  }

  setRating(star: number) {
    this.feedbackForm.patchValue({ rating: star });
  }

  submitFeedback() {
    // Log the form data before submitting
    console.log('Form data:', this.feedbackForm.value);

    const formData = {
      category: this.feedbackForm.value.category,
      feedbackDescription: this.feedbackForm.value.message,
      rating: this.rating,
    };

    // Check if the category value is correctly set
    console.log('Category:', this.feedbackForm.value.category);

    this.http.post(`${environment.apiUrl}/submit`, formData).subscribe({
      next: (response) => {
        console.log('Feedback submitted successfully', response);

        this.feedbackForm.reset({
          category: '',
          message: '',
          rating: 0,
        });

        this.successMessage = 'Feedback submitted successfully!';

        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (error) => {
        console.error('Error submitting feedback:', error);
      },
    });
  }
}
