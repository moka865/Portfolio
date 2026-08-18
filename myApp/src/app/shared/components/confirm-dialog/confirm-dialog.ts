import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-confirm-dialog',
  imports: [CommonModule],
  template: `
    @if (visible) {
      <div class="modal-backdrop" (click)="onCancel()">
        <div class="modal-card modal-sm text-center" (click)="$event.stopPropagation()">
          <div class="modal-body">
            <div class="confirm-icon"><i class="fas fa-triangle-exclamation"></i></div>
            <h3>{{ title }}</h3>
            <p>{{ message }}</p>
            <div class="confirm-actions">
              <button class="btn btn-secondary" (click)="onCancel()">Cancel</button>
              <button class="btn btn-danger" (click)="onConfirm()">
                <i class="fas fa-trash"></i> Confirm Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    }
  `,
  styles: [`
    .modal-backdrop {
      position: fixed; inset: 0; background: rgba(0,0,0,0.6);
      backdrop-filter: blur(8px); z-index: 5000;
      display: flex; align-items: center; justify-content: center;
      animation: fadeIn 0.2s ease;
    }
    .modal-card {
      background: rgba(30,41,59,0.95); backdrop-filter: blur(25px);
      border: 1px solid rgba(255,255,255,0.08); border-radius: 20px;
      width: 90%; max-width: 440px; box-shadow: 0 20px 40px rgba(0,0,0,0.4);
    }
    .modal-body { padding: 40px 32px; }
    .text-center { text-align: center; }
    .confirm-icon {
      width: 60px; height: 60px; border-radius: 50%;
      background: rgba(209,0,86,0.15); color: #d10056;
      display: flex; align-items: center; justify-content: center;
      font-size: 26px; margin: 0 auto 20px;
    }
    h3 { font-size: 20px; font-weight: 600; margin-bottom: 10px; color: #f8fafc; }
    p { font-size: 14px; color: #94a3b8; margin-bottom: 28px; line-height: 1.6; }
    .confirm-actions { display: flex; gap: 12px; justify-content: center; }
    .btn {
      padding: 12px 24px; border-radius: 14px; font-size: 14px; font-weight: 600;
      font-family: inherit; cursor: pointer; border: none;
      display: inline-flex; align-items: center; gap: 8px;
      transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
    }
    .btn-secondary {
      background: transparent; color: #f8fafc;
      border: 1px solid rgba(255,255,255,0.08);
    }
    .btn-secondary:hover { border-color: #cbd5e1; background: rgba(255,255,255,0.05); }
    .btn-danger {
      background: rgba(209,0,86,0.15); color: #d10056;
      border: 1px solid rgba(209,0,86,0.3);
    }
    .btn-danger:hover { background: #d10056; color: #fff; }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  `]
})
export class ConfirmDialogComponent {
  @Input() visible = false;
  @Input() title = 'Confirm Action';
  @Input() message = 'Are you sure you want to delete this item? This action cannot be undone.';
  @Output() confirmed = new EventEmitter<void>();
  @Output() cancelled = new EventEmitter<void>();

  onConfirm(): void {
    this.confirmed.emit();
  }

  onCancel(): void {
    this.cancelled.emit();
  }
}
