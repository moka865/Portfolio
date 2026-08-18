import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../../core/services/profile.service';
import { ToastService } from '../../../core/services/toast.service';
import { Profile, AboutCard } from '../../../core/models/profile.model';
import { IconPickerComponent } from '../../../shared/components/icon-picker/icon-picker';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-admin-about',
  imports: [CommonModule, FormsModule, IconPickerComponent, ConfirmDialogComponent],
  templateUrl: './about.html',
  styleUrl: '../admin-shared.css'
})
export class AdminAbout implements OnInit {
  profile: Profile = {
    name: '', statusBadge: '', professionalTitles: [], shortSummary: '',
    profileImage: '', image: '', aboutSubHeading: '', aboutMainHeading: '',
    aboutSectionIntro: '', aboutCards: [], contactSubHeading: '',
    contactMainHeading: '', contactSectionIntro: '', contactInfoTitle: '',
    contactInfoDesc: '', contactEmail: '', contactPhone: '', contactLocation: ''
  };

  cardModalVisible = false;
  editingCardIndex = -1;
  cardForm: AboutCard = { title: '', description: '', icon: 'fa-solid fa-laptop-code' };

  deleteConfirmVisible = false;
  deleteCardIndex = -1;

  constructor(
    private profileService: ProfileService,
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
        this.toast.error('Error', 'Failed to load about data.');
        this.cdr.markForCheck();
      }
    });
  }

  saveHeaders(): void {
    this.profileService.updateProfile(this.profile).subscribe({
      next: p => {
        this.profile = p;
        this.toast.success('Saved', 'About section headings saved.');
        this.cdr.markForCheck();
      },
      error: () => {
        this.toast.error('Error', 'Failed to save about headings.');
        this.cdr.markForCheck();
      }
    });
  }

  openAddCardModal(): void {
    this.editingCardIndex = -1;
    this.cardForm = { title: '', description: '', icon: 'fa-solid fa-laptop-code' };
    this.cardModalVisible = true;
    this.cdr.markForCheck();
  }

  openEditCardModal(index: number): void {
    this.editingCardIndex = index;
    const card = this.profile.aboutCards[index];
    this.cardForm = { ...card };
    this.cardModalVisible = true;
    this.cdr.markForCheck();
  }

  closeCardModal(): void {
    this.cardModalVisible = false;
    this.cdr.markForCheck();
  }

  saveCard(): void {
    if (!this.cardForm.title.trim() || !this.cardForm.description.trim()) {
      this.toast.error('Validation', 'Title and description are required.');
      return;
    }

    if (!this.profile.aboutCards) this.profile.aboutCards = [];

    if (this.editingCardIndex >= 0) {
      this.profile.aboutCards[this.editingCardIndex] = { ...this.cardForm };
    } else {
      this.profile.aboutCards.push({ ...this.cardForm });
    }

    this.profileService.updateProfile(this.profile).subscribe({
      next: p => {
        this.profile = p;
        this.toast.success('Saved', 'About card saved successfully.');
        this.closeCardModal();
      },
      error: () => {
        this.toast.error('Error', 'Failed to save about card.');
        this.cdr.markForCheck();
      }
    });
  }

  confirmDeleteCard(index: number): void {
    this.deleteCardIndex = index;
    this.deleteConfirmVisible = true;
    this.cdr.markForCheck();
  }

  executeDeleteCard(): void {
    if (this.deleteCardIndex >= 0) {
      this.profile.aboutCards.splice(this.deleteCardIndex, 1);
      this.profileService.updateProfile(this.profile).subscribe({
        next: p => {
          this.profile = p;
          this.toast.success('Deleted', 'About card deleted.');
          this.deleteConfirmVisible = false;
          this.cdr.markForCheck();
        },
        error: () => {
          this.toast.error('Error', 'Failed to delete about card.');
          this.cdr.markForCheck();
        }
      });
    }
  }

  onIconSelected(icon: string): void {
    this.cardForm.icon = icon;
    this.cdr.markForCheck();
  }
}
