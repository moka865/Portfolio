import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SocialService } from '../../../core/services/social.service';
import { ToastService } from '../../../core/services/toast.service';
import { Social } from '../../../core/models/social.model';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-admin-social',
  imports: [CommonModule, FormsModule, ConfirmDialogComponent],
  templateUrl: './social.html',
  styleUrl: '../admin-shared.css'
})
export class AdminSocial implements OnInit {
  socials: Social[] = [];

  socialModalVisible = false;
  editingSocialId: string | null = null;
  socialForm: Partial<Social> = {
    platform: 'github', label: 'GitHub', url: '', icon: 'fab fa-github', enabled: true
  };

  deleteConfirmVisible = false;
  deletingSocialId: string | null = null;

  platformIconMap: Record<string, { label: string; icon: string }> = {
    github: { label: 'GitHub', icon: 'fab fa-github' },
    linkedin: { label: 'LinkedIn', icon: 'fab fa-linkedin-in' },
    twitter: { label: 'Twitter / X', icon: 'fab fa-x-twitter' },
    email: { label: 'Email', icon: 'fas fa-envelope' },
    website: { label: 'Personal Website', icon: 'fas fa-globe' }
  };

  constructor(
    private socialService: SocialService,
    private toast: ToastService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadSocials();
  }

  loadSocials(): void {
    this.socialService.getSocials().subscribe({
      next: list => {
        this.socials = Array.isArray(list) ? list : [];
        this.cdr.markForCheck();
      },
      error: () => {
        this.toast.error('Error', 'Failed to load social profiles.');
        this.cdr.markForCheck();
      }
    });
  }

  toggleEnabled(social: Social): void {
    const updated = !social.enabled;
    this.socialService.updateSocial(social._id!, { enabled: updated }).subscribe({
      next: res => {
        social.enabled = res.enabled;
        this.toast.info('Status Updated', `${social.label || social.platform} visibility toggled.`);
        this.cdr.markForCheck();
      },
      error: () => {
        this.toast.error('Error', 'Failed to toggle visibility.');
        this.cdr.markForCheck();
      }
    });
  }

  openAddModal(): void {
    this.editingSocialId = null;
    this.socialForm = {
      platform: 'github', label: 'GitHub', url: '', icon: 'fab fa-github', enabled: true
    };
    this.socialModalVisible = true;
    this.cdr.markForCheck();
  }

  openEditModal(s: Social): void {
    this.editingSocialId = s._id || null;
    this.socialForm = { ...s };
    this.socialModalVisible = true;
    this.cdr.markForCheck();
  }

  closeModal(): void {
    this.socialModalVisible = false;
    this.cdr.markForCheck();
  }

  onPlatformChange(platform: string): void {
    this.socialForm.platform = platform;
    const info = this.platformIconMap[platform];
    if (info) {
      this.socialForm.label = info.label;
      this.socialForm.icon = info.icon;
    }
    this.cdr.markForCheck();
  }

  saveSocial(): void {
    if (!this.socialForm.url?.trim()) {
      this.toast.error('Validation', 'Profile URL is required.');
      return;
    }

    if (this.editingSocialId) {
      this.socialService.updateSocial(this.editingSocialId, this.socialForm).subscribe({
        next: () => {
          this.toast.success('Updated', 'Social link updated.');
          this.closeModal();
          this.loadSocials();
        },
        error: err => {
          this.toast.error('Error', err.error?.message || 'Failed to update link.');
          this.cdr.markForCheck();
        }
      });
    } else {
      this.socialService.createSocial(this.socialForm).subscribe({
        next: () => {
          this.toast.success('Created', 'Social connection added.');
          this.closeModal();
          this.loadSocials();
        },
        error: err => {
          this.toast.error('Error', err.error?.message || 'Failed to create connection.');
          this.cdr.markForCheck();
        }
      });
    }
  }

  confirmDelete(id: string): void {
    this.deletingSocialId = id;
    this.deleteConfirmVisible = true;
    this.cdr.markForCheck();
  }

  executeDelete(): void {
    if (this.deletingSocialId) {
      this.socialService.deleteSocial(this.deletingSocialId).subscribe({
        next: () => {
          this.toast.success('Deleted', 'Social link removed.');
          this.deleteConfirmVisible = false;
          this.loadSocials();
        },
        error: () => {
          this.toast.error('Error', 'Failed to delete connection.');
          this.cdr.markForCheck();
        }
      });
    }
  }
}
