import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subscription } from 'rxjs';
import { ToastService, Toast } from '../../../core/services/toast.service';

@Component({
  selector: 'app-toast',
  imports: [CommonModule],
  template: `
    <div class="toast-wrapper">
      @for (toast of toasts; track toast.id) {
        <div class="toast-item" [class]="toast.type">
          <i class="fas" [class.fa-check-circle]="toast.type === 'success'"
             [class.fa-times-circle]="toast.type === 'error'"
             [class.fa-info-circle]="toast.type === 'info'"></i>
          <div>
            <strong>{{ toast.title }}</strong>
            <span>{{ toast.message }}</span>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    .toast-wrapper {
      position: fixed;
      bottom: 24px;
      left: 24px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .toast-item {
      background: #1e293b;
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 14px;
      padding: 14px 20px;
      display: flex;
      align-items: center;
      gap: 12px;
      box-shadow: 0 20px 40px rgba(0,0,0,0.4);
      animation: slideIn 0.3s ease;
      min-width: 280px;
      max-width: 400px;
    }
    .toast-item.success { border-left: 4px solid #539e43; }
    .toast-item.success i { color: #539e43; }
    .toast-item.error { border-left: 4px solid #d10056; }
    .toast-item.error i { color: #d10056; }
    .toast-item.info { border-left: 4px solid #007dcc; }
    .toast-item.info i { color: #007dcc; }
    .toast-item i { font-size: 18px; }
    .toast-item strong { display: block; font-size: 14px; color: #f8fafc; }
    .toast-item span { font-size: 13px; color: rgba(255,255,255,0.7); }
    @keyframes slideIn {
      from { opacity: 0; transform: translateX(-30px); }
      to { opacity: 1; transform: translateX(0); }
    }
  `]
})
export class ToastComponent implements OnInit, OnDestroy {
  toasts: Toast[] = [];
  private sub!: Subscription;

  constructor(
    private toastService: ToastService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.sub = this.toastService.toasts$.subscribe(toast => {
      this.toasts.push(toast);
      this.cdr.markForCheck();
      setTimeout(() => {
        this.toasts = this.toasts.filter(t => t.id !== toast.id);
        this.cdr.markForCheck();
      }, 4000);
    });
  }

  ngOnDestroy(): void {
    if (this.sub) this.sub.unsubscribe();
  }
}
