import { CommonModule } from '@angular/common';
import { Component, inject, input, Input, output } from '@angular/core';

import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { CreateReservationRequest } from '../../../../core/models/reservation.model';
import { ReservationsApiService } from '../../../../core/api/reservations.api';
type ReservationType = 'Standard' | 'Vip' | 'Birthday';
@Component({
  selector: 'app-add-reservation',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './add-reservation.html',
  styleUrl: './add-reservation.css',
})
export class AddReservation {
  @Input() visible = false;

  onCancel = output<void>();
  onCreate = output<void>();
  userId = input<string>();

  fb = inject(FormBuilder);
  reservationsApiService = inject(ReservationsApiService);

  reservationTypes: { label: string; value: ReservationType }[] = [
    { label: 'Estándar', value: 'Standard' },
    { label: 'VIP', value: 'Vip' },
    { label: 'Cumpleaños', value: 'Birthday' }
  ];

  form = this.fb.group({
    type: ['Standard', Validators.required],
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    phone: [''],
    date: ['', Validators.required],
    time: ['', Validators.required],
    people: [2, Validators.required],
    birthdayAge: [],
    requiresCake: [],
    vipCode: [''],
    notes: ['']
  });

  constructor() { }

  get selectedType(): ReservationType {
    return this.form.value.type as ReservationType;
  }

  onClose() {
    this.onCancel.emit();
  }

  onSubmit() {
    if (this.form.invalid) return;

    const request = this.buildRequest();

    request.userId = "11111111-1111-1111-1111-111111111111"
    this.reservationsApiService.create(request).subscribe(data=>{
      console.log('data create=>', data);
      this.onCreate.emit();
    })

    console.log(request);
  }

  isReservationType(
    value: string | null | undefined
  ): value is ReservationType {
    return value === 'Standard'
      || value === 'Vip'
      || value === 'Birthday';
  }

  buildRequest(): CreateReservationRequest {
    const value = this.form.value;

    if (!this.isReservationType(value.type)) {
      throw new Error('Tipo de reserva inválido');
    }

    const dateTime = `${value.date}T${value.time}:00`;

    const request: CreateReservationRequest = {
      userId: this.userId() || '', 
      name: value.name!,
      email: value.email!,
      dateTime,
      peopleQuantity: value.people!,
      type: value.type
    };

    // VIP 
    if (value.type === 'Vip') {
      request.vipCode = value.vipCode!;
    }

    // Cumpleaños
    if (value.type === 'Birthday') {
      request.birthdayAge = value.birthdayAge!;
      request.requiresCake = value.requiresCake!;
    }

    return request;
  }
}
