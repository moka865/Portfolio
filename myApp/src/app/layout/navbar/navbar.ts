import { Component, HostListener, ChangeDetectorRef, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProfileService } from '../../core/services/profile.service';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar implements OnInit {
  scrolled = false;
  mobileMenuOpen = false;
  firstName = 'Ahmed';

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

  @HostListener('window:scroll')
  onScroll(): void {
    const isScrolled = window.scrollY > 50;
    if (this.scrolled !== isScrolled) {
      this.scrolled = isScrolled;
      this.cdr.markForCheck();
    }
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
    this.cdr.markForCheck();
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen = false;
    this.cdr.markForCheck();
  }
}