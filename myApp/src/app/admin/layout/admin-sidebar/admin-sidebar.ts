import { Component, Input, Output, EventEmitter, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ProfileService } from '../../../core/services/profile.service';

@Component({
  selector: 'app-admin-sidebar',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './admin-sidebar.html',
  styleUrl: './admin-sidebar.css'
})
export class AdminSidebar implements OnInit {
  @Input() sidebarOpen = false;
  @Output() closeSidebar = new EventEmitter<void>();

  firstName = 'Ahmed';

  menuItems = [
    { label: 'Management', isHeader: true },
    { path: 'dashboard', icon: 'fas fa-chart-pie', label: 'Dashboard' },
    { path: 'profile', icon: 'fas fa-user-circle', label: 'Profile & Hero' },
    { path: 'about', icon: 'fas fa-address-card', label: 'About Section' },
    { path: 'projects', icon: 'fas fa-folder-open', label: 'Projects Studio' },
    { path: 'skills', icon: 'fas fa-layer-group', label: 'Skills & Tech' },
    { label: 'Connect', isHeader: true },
    { path: 'social', icon: 'fas fa-share-nodes', label: 'Social Profiles' },
    { path: 'contact', icon: 'fas fa-envelope-open-text', label: 'Contact Messages' },
  ];

  constructor(
    private profileService: ProfileService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.profileService.getProfile().subscribe({
      next: profile => {
        if (profile && profile.name) {
          const parts = profile.name.trim().split(' ');
          this.firstName = parts[0] || 'Ahmed';
          this.cdr.markForCheck();
        }
      },
      error: () => {}
    });
  }

  onClose(): void {
    this.closeSidebar.emit();
  }
}
