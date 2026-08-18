import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-icon-picker',
  imports: [CommonModule],
  template: `
    <div class="icon-picker-grid">
      @for (icon of icons; track icon) {
        <div class="icon-option" [class.selected]="icon === selectedIcon" (click)="selectIcon(icon)">
          <i [class]="icon"></i>
        </div>
      }
    </div>
  `,
  styles: [`
    .icon-picker-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(48px, 1fr));
      gap: 10px;
    }
    .icon-option {
      width: 48px; height: 48px; border-radius: 10px;
      background: rgba(255,255,255,0.04);
      border: 1px solid rgba(255,255,255,0.08);
      display: flex; align-items: center; justify-content: center;
      font-size: 18px; color: #94a3b8; cursor: pointer;
      transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
    }
    .icon-option:hover {
      border-color: #007dcc; color: #007dcc;
      background: rgba(0,125,204,0.1);
    }
    .icon-option.selected {
      border-color: #007dcc; color: #fff;
      background: rgba(0,125,204,0.25);
      box-shadow: 0 0 0 3px rgba(0,125,204,0.35);
    }
  `]
})
export class IconPickerComponent {
  @Input() selectedIcon = 'fa-solid fa-laptop-code';
  @Output() iconSelected = new EventEmitter<string>();

  icons: string[] = [
    'fa-solid fa-laptop-code',
    'fa-solid fa-globe',
    'fa-solid fa-mobile-screen',
    'fa-solid fa-database',
    'fa-solid fa-chart-column',
    'fa-solid fa-brain',
    'fa-solid fa-robot',
    'fa-solid fa-code',
    'fa-solid fa-server',
    'fa-solid fa-cloud',
    'fa-solid fa-gamepad',
    'fa-solid fa-cart-shopping',
    'fa-solid fa-palette',
    'fa-solid fa-lock',
    'fa-solid fa-chart-line',
    'fa-solid fa-microchip',
    'fa-solid fa-terminal'
  ];

  selectIcon(icon: string): void {
    this.selectedIcon = icon;
    this.iconSelected.emit(icon);
  }
}
