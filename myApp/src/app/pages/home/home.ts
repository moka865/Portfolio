import { Component, OnInit, OnDestroy, HostListener, ElementRef, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProfileService } from '../../core/services/profile.service';
import { SocialService } from '../../core/services/social.service';
import { ProjectService } from '../../core/services/project.service';
import { SkillService } from '../../core/services/skill.service';
import { Profile } from '../../core/models/profile.model';
import { Social } from '../../core/models/social.model';
import { forkJoin, catchError, of } from 'rxjs';
import { environment } from '../../environment';

@Component({
  selector: 'app-home',
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit, OnDestroy {
  profile: Profile | null = null;
  socials: Social[] = [];
  stats: { number: string; label: string }[] = [];
  showBackToTop = false;
  typingText = '';
  private typingTimer: any = null;
  apiUrl = environment.apiUrl.replace('/api', '');

  constructor(
    private profileService: ProfileService,
    private socialService: SocialService,
    private projectService: ProjectService,
    private skillService: SkillService,
    private el: ElementRef,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    forkJoin({
      profile: this.profileService.getProfile().pipe(catchError(err => {
        console.error('Profile fetch error:', err);
        return of(null);
      })),
      socials: this.socialService.getSocials().pipe(catchError(err => {
        console.error('Socials fetch error:', err);
        return of([]);
      })),
      projects: this.projectService.getProjects().pipe(catchError(err => {
        console.error('Projects fetch error:', err);
        return of([]);
      })),
      skills: this.skillService.getSkills().pipe(catchError(err => {
        console.error('Skills fetch error:', err);
        return of([]);
      }))
    }).subscribe({
      next: ({ profile, socials, projects, skills }) => {
        this.profile = profile;
        this.socials = Array.isArray(socials) ? socials.filter(s => s && s.enabled) : [];
        const projectArr = Array.isArray(projects) ? projects : [];
        const skillArr = Array.isArray(skills) ? skills : [];
        
        this.stats = [
          { number: `${projectArr.length}+`, label: 'Projects Built' },
          { number: `${skillArr.length}+`, label: 'Core Tech Tools' },
          { number: '100%', label: 'Clean Code Focus' },
          { number: '24/7', label: 'Continuous Learning' }
        ];

        if (profile) {
          this.initTypingEffect(profile.professionalTitles || []);
        }

        this.cdr.markForCheck();
        setTimeout(() => this.initReveal(), 50);
      },
      error: err => {
        console.error('Home component initialization error:', err);
        this.cdr.markForCheck();
      }
    });
  }

  ngOnDestroy(): void {
    if (this.typingTimer) clearTimeout(this.typingTimer);
  }

  @HostListener('window:scroll')
  onScroll(): void {
    const isVisible = window.scrollY > 400;
    if (this.showBackToTop !== isVisible) {
      this.showBackToTop = isVisible;
      this.cdr.markForCheck();
    }
  }

  scrollToTop(): void {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  getImageUrl(img?: string): string {
    if (!img) return 'Me.png';
    if (img.startsWith('http://') || img.startsWith('https://')) return img;
    if (img.includes('uploads/')) {
      const cleanPath = img.startsWith('/') ? img : '/' + img;
      return this.apiUrl + cleanPath;
    }
    if (img.includes('Me.png')) return 'Me.png';
    return img;
  }

  private initTypingEffect(phrases: string[]): void {
    if (!phrases || !phrases.length) phrases = ['Full-Stack Web Developer'];
    let phraseIdx = 0, charIdx = 0, isDeleting = false;

    const type = () => {
      const current = phrases[phraseIdx] || '';
      if (isDeleting) {
        this.typingText = current.substring(0, charIdx - 1);
        charIdx--;
      } else {
        this.typingText = current.substring(0, charIdx + 1);
        charIdx++;
      }
      this.cdr.markForCheck();

      let speed = isDeleting ? 40 : 80;
      if (!isDeleting && charIdx === current.length) {
        speed = 2000; isDeleting = true;
      } else if (isDeleting && charIdx === 0) {
        isDeleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        speed = 400;
      }
      this.typingTimer = setTimeout(type, speed);
    };
    type();
  }

  private initReveal(): void {
    const els = this.el.nativeElement.querySelectorAll('.reveal');
    els.forEach((el: Element) => el.classList.add('revealed'));
    this.cdr.markForCheck();
  }
}