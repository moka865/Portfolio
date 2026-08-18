import { Component, OnInit, AfterViewInit, ElementRef, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SkillService } from '../../core/services/skill.service';
import { Skill } from '../../core/models/skill.model';

@Component({
  selector: 'app-skills',
  imports: [CommonModule],
  templateUrl: './skills.html',
  styleUrl: './skills.css'
})
export class Skills implements OnInit, AfterViewInit {
  skills: Skill[] = [];
  private observer!: IntersectionObserver;

  constructor(
    private skillService: SkillService,
    private el: ElementRef,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.skillService.getSkills().subscribe({
      next: s => {
        this.skills = Array.isArray(s) ? s : [];
        this.cdr.markForCheck();
        setTimeout(() => this.animateBars(), 100);
      },
      error: err => {
        console.error('Skills page error:', err);
        this.cdr.markForCheck();
      }
    });
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) this.animateBars();
      });
    }, { threshold: 0.15 });
    const section = this.el.nativeElement.querySelector('.skills-section');
    if (section) this.observer.observe(section);
  }

  getCategoryClass(category: string): string {
    const map: Record<string, string> = {
      frontend: 'react', backend: 'node', database: 'sql', tools: 'ai'
    };
    return map[category] || 'js';
  }

  private animateBars(): void {
    const fills = this.el.nativeElement.querySelectorAll('.skill-fill');
    fills.forEach((fill: HTMLElement) => {
      const width = fill.getAttribute('data-width');
      if (width) fill.style.width = width;
    });
    this.cdr.markForCheck();
  }
}
