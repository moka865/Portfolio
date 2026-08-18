import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProjectService } from '../../../core/services/project.service';
import { ToastService } from '../../../core/services/toast.service';
import { Project } from '../../../core/models/project.model';
import { IconPickerComponent } from '../../../shared/components/icon-picker/icon-picker';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-admin-projects',
  imports: [CommonModule, FormsModule, IconPickerComponent, ConfirmDialogComponent],
  templateUrl: './projects.html',
  styleUrl: '../admin-shared.css'
})
export class AdminProjects implements OnInit {
  projects: Project[] = [];
  filteredProjects: Project[] = [];
  searchTerm = '';

  projectModalVisible = false;
  editingProjectId: string | null = null;
  projectForm: Partial<Project> = {
    title: '', description: '', category: 'fullstack', categoryName: 'Full-Stack',
    icon: 'fa-solid fa-laptop-code', technologies: [], liveUrl: '#', githubUrl: '#'
  };

  techInputText = '';

  deleteConfirmVisible = false;
  deletingProjectId: string | null = null;

  constructor(
    private projectService: ProjectService,
    private toast: ToastService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProjects();
  }

  loadProjects(): void {
    this.projectService.getProjects().subscribe({
      next: list => {
        this.projects = Array.isArray(list) ? list : [];
        this.applyFilter();
        this.cdr.markForCheck();
      },
      error: () => {
        this.toast.error('Error', 'Failed to load projects.');
        this.cdr.markForCheck();
      }
    });
  }

  applyFilter(): void {
    const term = this.searchTerm.trim().toLowerCase();
    if (!term) {
      this.filteredProjects = [...this.projects];
    } else {
      this.filteredProjects = this.projects.filter(p =>
        p.title.toLowerCase().includes(term) ||
        p.description.toLowerCase().includes(term) ||
        p.technologies?.some(t => t.toLowerCase().includes(term))
      );
    }
    this.cdr.markForCheck();
  }

  openAddModal(): void {
    this.editingProjectId = null;
    this.projectForm = {
      title: '', description: '', category: 'fullstack', categoryName: 'Full-Stack',
      icon: 'fa-solid fa-laptop-code', technologies: ['React', 'Node.js'], liveUrl: '#', githubUrl: '#'
    };
    this.techInputText = '';
    this.projectModalVisible = true;
    this.cdr.markForCheck();
  }

  openEditModal(p: Project): void {
    this.editingProjectId = p._id || null;
    this.projectForm = { ...p, technologies: [...(p.technologies || [])] };
    this.techInputText = '';
    this.projectModalVisible = true;
    this.cdr.markForCheck();
  }

  closeModal(): void {
    this.projectModalVisible = false;
    this.cdr.markForCheck();
  }

  onCategoryChange(cat: string): void {
    const map: Record<string, string> = {
      fullstack: 'Full-Stack', ai: 'AI & Data', frontend: 'Frontend', backend: 'Backend', mobile: 'Mobile'
    };
    this.projectForm.category = cat;
    this.projectForm.categoryName = map[cat] || 'Full-Stack';
    this.cdr.markForCheck();
  }

  addTechTag(event: Event): void {
    const kbEvent = event as KeyboardEvent;
    if (kbEvent.key === 'Enter') {
      event.preventDefault();
      const val = this.techInputText.trim();
      if (val && !this.projectForm.technologies?.includes(val)) {
        if (!this.projectForm.technologies) this.projectForm.technologies = [];
        this.projectForm.technologies.push(val);
        this.techInputText = '';
        this.cdr.markForCheck();
      }
    }
  }

  removeTechTag(index: number): void {
    this.projectForm.technologies?.splice(index, 1);
    this.cdr.markForCheck();
  }

  saveProject(): void {
    if (!this.projectForm.title?.trim() || !this.projectForm.description?.trim()) {
      this.toast.error('Validation', 'Title and description are required.');
      return;
    }

    if (this.editingProjectId) {
      this.projectService.updateProject(this.editingProjectId, this.projectForm).subscribe({
        next: () => {
          this.toast.success('Updated', 'Project updated successfully.');
          this.closeModal();
          this.loadProjects();
        },
        error: err => {
          this.toast.error('Error', err.error?.message || 'Failed to update project.');
          this.cdr.markForCheck();
        }
      });
    } else {
      this.projectService.createProject(this.projectForm).subscribe({
        next: () => {
          this.toast.success('Created', 'New project added successfully.');
          this.closeModal();
          this.loadProjects();
        },
        error: err => {
          this.toast.error('Error', err.error?.message || 'Failed to create project.');
          this.cdr.markForCheck();
        }
      });
    }
  }

  confirmDelete(id: string): void {
    this.deletingProjectId = id;
    this.deleteConfirmVisible = true;
    this.cdr.markForCheck();
  }

  executeDelete(): void {
    if (this.deletingProjectId) {
      this.projectService.deleteProject(this.deletingProjectId).subscribe({
        next: () => {
          this.toast.success('Deleted', 'Project deleted successfully.');
          this.deleteConfirmVisible = false;
          this.loadProjects();
        },
        error: () => {
          this.toast.error('Error', 'Failed to delete project.');
          this.cdr.markForCheck();
        }
      });
    }
  }

  onIconSelected(icon: string): void {
    this.projectForm.icon = icon;
    this.cdr.markForCheck();
  }
}
