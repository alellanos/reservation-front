import { inject, Injectable, signal } from '@angular/core';
import { ReservationsApiService } from '../../../core/api/reservations.api';

@Injectable({ providedIn: 'root' })
export class ReservationsStore {

  private readonly api = inject(ReservationsApiService);

  // STATE
  reservations = signal<any[]>([]);
  loading = signal(false);

  // ACTIONS
  loadAll() {
    this.loading.set(true);

    this.api.getAll().subscribe({
      next: res => {
        this.reservations.set(res);
        this.loading.set(false);
      },
      error: err => {
        console.error(err);
        this.loading.set(false);
      }
    });
  }

  refresh() {
    this.loadAll();
  }
}
