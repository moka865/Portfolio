import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService } from '../../../core/services/profile.service';
import { ContactService } from '../../../core/services/contact.service';
import { ToastService } from '../../../core/services/toast.service';
import { Profile } from '../../../core/models/profile.model';
import { ContactMessage } from '../../../core/models/contact.model';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-admin-contact',
  imports: [CommonModule, FormsModule, ConfirmDialogComponent],
  templateUrl: './contact.html',
  styleUrl: '../admin-shared.css'
})
export class AdminContact implements OnInit {
  profile: Profile = {
    name: '', statusBadge: '', professionalTitles: [], shortSummary: '',
    profileImage: '', image: '', aboutSubHeading: '', aboutMainHeading: '',
    aboutSectionIntro: '', aboutCards: [], contactSubHeading: '',
    contactMainHeading: '', contactSectionIntro: '', contactInfoTitle: '',
    contactInfoDesc: '', contactEmail: '', contactPhone: '', contactLocation: ''
  };

  messages: ContactMessage[] = [];

  deleteConfirmVisible = false;
  deletingMessageId: string | null = null;

  constructor(
    private profileService: ProfileService,
    private contactService: ContactService,
    private toast: ToastService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProfile();
    this.loadMessages();
  }

  loadProfile(): void {
    this.profileService.getProfile().subscribe({
      next: p => {
        if (p) this.profile = p;
        this.cdr.markForCheck();
      },
      error: () => {
        this.toast.error('Error', 'Failed to load contact settings.');
        this.cdr.markForCheck();
      }
    });
  }

  loadMessages(): void {
    this.contactService.getMessages().subscribe({
      next: list => {
        this.messages = Array.isArray(list) ? list : [];
        this.cdr.markForCheck();
      },
      error: () => {
        this.toast.error('Error', 'Failed to load inbox messages.');
        this.cdr.markForCheck();
      }
    });
  }

  saveContactSettings(): void {
    this.profileService.updateProfile(this.profile).subscribe({
      next: p => {
        this.profile = p;
        this.toast.success('Saved', 'Contact parameters saved successfully.');
        this.cdr.markForCheck();
      },
      error: () => {
        this.toast.error('Error', 'Failed to save contact settings.');
        this.cdr.markForCheck();
      }
    });
  }

  toggleRead(msg: ContactMessage): void {
    this.contactService.toggleRead(msg._id!).subscribe({
      next: updated => {
        msg.read = updated.read;
        this.toast.info('Status Changed', `Message marked as ${msg.read ? 'read' : 'unread'}.`);
        this.cdr.markForCheck();
      },
      error: () => {
        this.toast.error('Error', 'Failed to update message status.');
        this.cdr.markForCheck();
      }
    });
  }

  confirmDeleteMessage(id: string): void {
    this.deletingMessageId = id;
    this.deleteConfirmVisible = true;
    this.cdr.markForCheck();
  }

  executeDeleteMessage(): void {
    if (this.deletingMessageId) {
      this.contactService.deleteMessage(this.deletingMessageId).subscribe({
        next: () => {
          this.toast.success('Deleted', 'Message deleted from inbox.');
          this.deleteConfirmVisible = false;
          this.loadMessages();
        },
        error: () => {
          this.toast.error('Error', 'Failed to delete message.');
          this.cdr.markForCheck();
        }
      });
    }
  }

  formatDate(dateStr?: string): string {
    if (!dateStr) return '';
    try {
      return new Date(dateStr).toLocaleString();
    } catch {
      return dateStr;
    }
  }
}
