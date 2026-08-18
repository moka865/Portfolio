import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../core/services/profile.service';
import { ContactService } from '../../core/services/contact.service';
import { ToastService } from '../../core/services/toast.service';
import { Profile } from '../../core/models/profile.model';

@Component({
  selector: 'app-contact',
  imports: [CommonModule, FormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css'
})
export class Contact implements OnInit {
  profile: Profile | null = null;
  formData = { name: '', email: '', message: '' };
  submitting = false;

  constructor(
    private profileService: ProfileService,
    private contactService: ContactService,
    private toast: ToastService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.profileService.getProfile().subscribe({
      next: p => {
        this.profile = p;
        this.cdr.markForCheck();
      },
      error: err => {
        console.error('Contact page profile error:', err);
        this.cdr.markForCheck();
      }
    });
  }

  submitForm(): void {
    if (!this.formData.name.trim() || !this.formData.email.trim() || !this.formData.message.trim()) {
      this.toast.error('Validation', 'Please fill in all required fields.');
      return;
    }
    this.submitting = true;
    this.cdr.markForCheck();

    this.contactService.submitMessage(this.formData).subscribe({
      next: () => {
        this.toast.success('Message Sent!', `Thank you ${this.formData.name}, your message has been delivered.`);
        this.formData = { name: '', email: '', message: '' };
        this.submitting = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        this.toast.error('Error', err.error?.message || 'Failed to send message.');
        this.submitting = false;
        this.cdr.markForCheck();
      }
    });
  }
}
