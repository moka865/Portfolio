import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { forkJoin, catchError, of } from 'rxjs';
import { ProjectService } from '../../../core/services/project.service';
import { SkillService } from '../../../core/services/skill.service';
import { ProfileService } from '../../../core/services/profile.service';
import { ContactService } from '../../../core/services/contact.service';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class AdminDashboard implements OnInit {
  projectCount = 0;
  skillCount = 0;
  titlesCount = 0;
  messageCount = 0;

  shortcuts = [
    { path: '/admin/profile', icon: 'fas fa-user-pen', title: 'Profile & Hero', desc: 'Edit name, status badge, short summary, and rotating titles' },
    { path: '/admin/about', icon: 'fas fa-address-card', title: 'About Section', desc: 'Manage about sub-headings, main intro, and about cards' },
    { path: '/admin/projects', icon: 'fas fa-folder-plus', title: 'Projects Studio', desc: 'Add/edit projects with visual icon selection & ordering' },
    { path: '/admin/skills', icon: 'fas fa-layer-group', title: 'Skills & Tech', desc: 'Modify tech stack, categories, and progress levels' },
    { path: '/admin/social', icon: 'fas fa-link', title: 'Social Profiles', desc: 'Toggle or update GitHub, LinkedIn, Email, and social links' },
    { path: '/admin/contact', icon: 'fas fa-envelope-open-text', title: 'Contact Messages', desc: 'View submitted contact messages and configure public details' },
  ];

  constructor(
    private projectService: ProjectService,
    private skillService: SkillService,
    private profileService: ProfileService,
    private contactService: ContactService,
    private router: Router,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    forkJoin({
      projects: this.projectService.getProjects().pipe(catchError(() => of([]))),
      skills: this.skillService.getSkills().pipe(catchError(() => of([]))),
      profile: this.profileService.getProfile().pipe(catchError(() => of(null))),
      messages: this.contactService.getMessages().pipe(catchError(() => of([])))
    }).subscribe(({ projects, skills, profile, messages }) => {
      this.projectCount = Array.isArray(projects) ? projects.length : 0;
      this.skillCount = Array.isArray(skills) ? skills.length : 0;
      this.titlesCount = profile?.professionalTitles?.length || 0;
      this.messageCount = Array.isArray(messages) ? messages.length : 0;
      this.cdr.markForCheck();
    });
  }

  navigate(path: string): void {
    this.router.navigate([path]);
  }
}
