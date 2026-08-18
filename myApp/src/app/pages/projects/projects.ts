import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProjectService } from '../../core/services/project.service';
import { Project } from '../../core/models/project.model';
import { ToastService } from '../../core/services/toast.service';

@Component({
  selector: 'app-projects',
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.css'
})
export class Projects implements OnInit {
  projects: Project[] = [];
  filteredProjects: Project[] = [];
  activeFilter = 'all';
  filters = [
    { value: 'all', label: 'All Projects' },
    { value: 'fullstack', label: 'Full-Stack' },
    { value: 'ai', label: 'AI & Data' },
    { value: 'frontend', label: 'Frontend' }
  ];

  constructor(
    private projectService: ProjectService,
    private toast: ToastService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.projectService.getProjects().subscribe({
      next: p => {
        this.projects = Array.isArray(p) ? p : [];
        this.filteredProjects = this.projects;
        this.cdr.markForCheck();
      },
      error: err => {
        console.error('Projects page error:', err);
        this.cdr.markForCheck();
      }
    });
  }

  setFilter(filter: string): void {
    this.activeFilter = filter;
    this.filteredProjects = filter === 'all'
      ? this.projects
      : this.projects.filter(p => p.category === filter);
    this.cdr.markForCheck();
  }

  handleLink(event: Event, url: string, type: string): void {
    if (!url || url === '#') {
      event.preventDefault();
      this.toast.info(type, type === 'Live Demo' ? 'Live demo link ready.' : 'Source code available on request.');
    }
  }

  capitalize(str: string): string {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
  }
}