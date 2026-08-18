import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-header',
  imports: [CommonModule],
  templateUrl: './admin-header.html',
  styleUrl: './admin-header.css'
})
export class AdminHeader {
  @Output() toggleSidebar = new EventEmitter<void>();

  titlesMap: Record<string, { title: string; subtitle: string }> = {
    dashboard: { title: 'Dashboard', subtitle: 'Portfolio Content & Control Studio' },
    profile: { title: 'Profile & Hero', subtitle: 'Manage personal details and hero settings' },
    about: { title: 'About Section', subtitle: 'Manage about page headings and cards' },
    projects: { title: 'Projects Studio', subtitle: 'Manage featured project cards' },
    skills: { title: 'Skills & Tech', subtitle: 'Manage technical proficiencies' },
    social: { title: 'Social Profiles', subtitle: 'Manage external profile URLs' },
    contact: { title: 'Contact Messages', subtitle: 'View submitted messages and contact settings' },
  };

  constructor(private router: Router) {}

  onToggle(): void {
    this.toggleSidebar.emit();
  }

  getCurrentTitle(): string {
    const url = this.router.url;
    for (const key of Object.keys(this.titlesMap)) {
      if (url.includes(key)) return this.titlesMap[key].title;
    }
    return 'Dashboard';
  }

  getCurrentSubtitle(): string {
    const url = this.router.url;
    for (const key of Object.keys(this.titlesMap)) {
      if (url.includes(key)) return this.titlesMap[key].subtitle;
    }
    return 'Portfolio Content & Control Studio';
  }
}
