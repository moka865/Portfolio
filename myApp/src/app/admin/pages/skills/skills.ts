import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SkillService } from '../../../core/services/skill.service';
import { ToastService } from '../../../core/services/toast.service';
import { Skill } from '../../../core/models/skill.model';
import { IconPickerComponent } from '../../../shared/components/icon-picker/icon-picker';
import { ConfirmDialogComponent } from '../../../shared/components/confirm-dialog/confirm-dialog';

@Component({
  selector: 'app-admin-skills',
  imports: [CommonModule, FormsModule, IconPickerComponent, ConfirmDialogComponent],
  templateUrl: './skills.html',
  styleUrl: '../admin-shared.css'
})
export class AdminSkills implements OnInit {
  skills: Skill[] = [];
  skillModalVisible = false;
  editingSkillId: string | null = null;
  skillForm: Partial<Skill> = {
    name: '', subtitle: '', category: 'frontend', level: 85, icon: 'fa-solid fa-code'
  };

  deleteConfirmVisible = false;
  deletingSkillId: string | null = null;

  constructor(
    private skillService: SkillService,
    private toast: ToastService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadSkills();
  }

  loadSkills(): void {
    this.skillService.getSkills().subscribe({
      next: list => {
        this.skills = Array.isArray(list) ? list : [];
        this.cdr.markForCheck();
      },
      error: () => {
        this.toast.error('Error', 'Failed to load skills.');
        this.cdr.markForCheck();
      }
    });
  }

  openAddModal(): void {
    this.editingSkillId = null;
    this.skillForm = {
      name: '', subtitle: '', category: 'frontend', level: 85, icon: 'fa-solid fa-code'
    };
    this.skillModalVisible = true;
    this.cdr.markForCheck();
  }

  openEditModal(s: Skill): void {
    this.editingSkillId = s._id || null;
    this.skillForm = { ...s };
    this.skillModalVisible = true;
    this.cdr.markForCheck();
  }

  closeModal(): void {
    this.skillModalVisible = false;
    this.cdr.markForCheck();
  }

  saveSkill(): void {
    if (!this.skillForm.name?.trim()) {
      this.toast.error('Validation', 'Skill name is required.');
      return;
    }
    if (this.skillForm.level === undefined || this.skillForm.level < 0 || this.skillForm.level > 100) {
      this.toast.error('Validation', 'Proficiency level must be between 0 and 100.');
      return;
    }

    if (this.editingSkillId) {
      this.skillService.updateSkill(this.editingSkillId, this.skillForm).subscribe({
        next: () => {
          this.toast.success('Updated', 'Skill updated successfully.');
          this.closeModal();
          this.loadSkills();
        },
        error: err => {
          this.toast.error('Error', err.error?.message || 'Failed to update skill.');
          this.cdr.markForCheck();
        }
      });
    } else {
      this.skillService.createSkill(this.skillForm).subscribe({
        next: () => {
          this.toast.success('Created', 'Skill added successfully.');
          this.closeModal();
          this.loadSkills();
        },
        error: err => {
          this.toast.error('Error', err.error?.message || 'Failed to create skill.');
          this.cdr.markForCheck();
        }
      });
    }
  }

  confirmDelete(id: string): void {
    this.deletingSkillId = id;
    this.deleteConfirmVisible = true;
    this.cdr.markForCheck();
  }

  executeDelete(): void {
    if (this.deletingSkillId) {
      this.skillService.deleteSkill(this.deletingSkillId).subscribe({
        next: () => {
          this.toast.success('Deleted', 'Skill deleted successfully.');
          this.deleteConfirmVisible = false;
          this.loadSkills();
        },
        error: () => {
          this.toast.error('Error', 'Failed to delete skill.');
          this.cdr.markForCheck();
        }
      });
    }
  }

  onIconSelected(icon: string): void {
    this.skillForm.icon = icon;
    this.cdr.markForCheck();
  }
}
