import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../../core/services/profile.service';
import { UploadService } from '../../../core/services/upload.service';
import { ToastService } from '../../../core/services/toast.service';
import { Profile } from '../../../core/models/profile.model';
import { environment } from '../../../environment';

@Component({
  selector: 'app-admin-profile',
  imports: [CommonModule, FormsModule],
  templateUrl: './profile.html',
  styleUrl: '../admin-shared.css'
})
export class AdminProfile implements OnInit {
  profile: Profile = {
    name: '',
    statusBadge: '',
    professionalTitles: [],
    shortSummary: '',
    profileImage: '',
    image: '',
    aboutSubHeading: '',
    aboutMainHeading: '',
    aboutSectionIntro: '',
    aboutCards: [],
    contactSubHeading: '',
    contactMainHeading: '',
    contactSectionIntro: '',
    contactInfoTitle: '',
    contactInfoDesc: '',
    contactEmail: '',
    contactPhone: '',
    contactLocation: ''
  };

  titleModalVisible = false;
  editingTitleIndex = -1;
  titleInputText = '';
  apiUrl = environment.apiUrl.replace('/api', '');

  constructor(
    private profileService: ProfileService,
    private uploadService: UploadService,
    private toast: ToastService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    this.profileService.getProfile().subscribe({
      next: p => {
        if (p) this.profile = p;
        this.cdr.markForCheck();
      },
      error: () => {
        this.toast.error('Error', 'Failed to load profile data.');
        this.cdr.markForCheck();
      }
    });
  }

  getAvatarUrl(): string {
    const img = this.profile.profileImage || this.profile.image;
    if (!img) return 'Me.png';
    if (img.startsWith('/uploads')) return this.apiUrl + img;
    return img.startsWith('http') ? img : 'Me.png';
  }

  onAvatarSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const file = input.files[0];
      this.uploadService.uploadFile(file).subscribe({
        next: res => {
          this.profile.profileImage = res.url;
          this.profile.image = res.url;
          this.toast.success('Uploaded', 'Profile picture updated successfully.');
          this.saveProfile();
        },
        error: err => {
          this.toast.error('Error', err.error?.message || 'File upload failed.');
          this.cdr.markForCheck();
        }
      });
    }
  }

  removeAvatar(): void {
    this.profile.profileImage = 'Me.png';
    this.profile.image = 'Me.png';
    this.saveProfile();
  }

  saveProfile(): void {
    this.profileService.updateProfile(this.profile).subscribe({
      next: p => {
        this.profile = p;
        this.toast.success('Saved', 'Profile details saved successfully!');
        this.cdr.markForCheck();
      },
      error: () => {
        this.toast.error('Error', 'Failed to save profile details.');
        this.cdr.markForCheck();
      }
    });
  }

  openAddTitleModal(): void {
    this.editingTitleIndex = -1;
    this.titleInputText = '';
    this.titleModalVisible = true;
    this.cdr.markForCheck();
  }

  openEditTitleModal(index: number): void {
    this.editingTitleIndex = index;
    this.titleInputText = this.profile.professionalTitles[index] || '';
    this.titleModalVisible = true;
    this.cdr.markForCheck();
  }

  closeTitleModal(): void {
    this.titleModalVisible = false;
    this.cdr.markForCheck();
  }

  saveTitle(): void {
    if (!this.titleInputText.trim()) {
      this.toast.error('Validation', 'Title text cannot be empty.');
      return;
    }

    if (this.editingTitleIndex >= 0) {
      this.profile.professionalTitles[this.editingTitleIndex] = this.titleInputText.trim();
    } else {
      if (!this.profile.professionalTitles) this.profile.professionalTitles = [];
      this.profile.professionalTitles.push(this.titleInputText.trim());
    }

    this.saveProfile();
    this.closeTitleModal();
  }

  deleteTitle(index: number): void {
    this.profile.professionalTitles.splice(index, 1);
    this.saveProfile();
  }

  moveTitleUp(index: number): void {
    if (index > 0) {
      const temp = this.profile.professionalTitles[index];
      this.profile.professionalTitles[index] = this.profile.professionalTitles[index - 1];
      this.profile.professionalTitles[index - 1] = temp;
      this.saveProfile();
    }
  }

  moveTitleDown(index: number): void {
    if (index < this.profile.professionalTitles.length - 1) {
      const temp = this.profile.professionalTitles[index];
      this.profile.professionalTitles[index] = this.profile.professionalTitles[index + 1];
      this.profile.professionalTitles[index + 1] = temp;
      this.saveProfile();
    }
  }
}
