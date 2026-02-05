import { CommonModule } from '@angular/common';
import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { ReactiveFormsModule, Validators, FormBuilder } from '@angular/forms';

@Component({
  selector: 'app-cancel-reservation',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './cancel-reservation.html',
  styleUrl: './cancel-reservation.css',
})
export class CancelReservation {
  @Input() visible = false;
  @Input() reservationName?: string;

  @Output() cancel = new EventEmitter<void>();
  @Output() confirm = new EventEmitter<string>();

  fb = inject(FormBuilder);

  form = this.fb.group({
    reason: ['', [Validators.required, Validators.minLength(5)]]
  });

  onCancel() {
    this.form.reset();
    this.cancel.emit();
  }

  onConfirm() {
    if (this.form.invalid) return;

    this.confirm.emit(this.form.value.reason!);
    this.form.reset();
  }
}
