import { Component, signal, computed, inject, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { AddReservation } from './add-reservation/add-reservation';
import { ReservationsStore } from './reservations.store';
import { Paginator } from '../../../core/components/paginator/paginator';
import { ReservationsApiService } from '../../../core/api/reservations.api';
import { CancelReservation } from './cancel-reservation/cancel-reservation';

export type ReservationStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Completed'
  | 'Cancelled'
  | 'NoShow';

type ReservationTab = ReservationStatus | 'All';

type ReservationAction =
  | 'Confirm'
  | 'Complete'
  | 'Cancel'
  | 'NoShow';

const STATUS_TRANSITIONS: Record<
  ReservationStatus,
  ReservationAction[]
> = {
  Pending: ['Confirm', 'Cancel'],
  Confirmed: ['Complete', 'Cancel', 'NoShow'],
  Completed: [],
  Cancelled: [],
  NoShow: []
};

export const ACTION_LABELS: Record<ReservationAction, string> = {
  Confirm: 'Confirmar',
  Complete: 'Completar',
  Cancel: 'Cancelar',
  NoShow: 'No asistió'
};

export const ACTION_CLASSES: Record<ReservationAction, string> = {
  Confirm: 'text-green-600',
  Complete: 'text-blue-600',
  Cancel: 'text-red-600',
  NoShow: 'text-gray-600'
};

@Component({
  selector: 'app-reservations',
  imports: [CommonModule, AddReservation, Paginator, CancelReservation, DatePipe],
  templateUrl: './reservations.html',
  styleUrl: './reservations.css',
})
export class Reservations implements OnInit {
  private api = inject(ReservationsApiService);
  private store = inject(ReservationsStore);

  ngOnInit() {
    this.store.loadAll();
  }

  page = signal(1);
  pageSize = 4;

  reservations = this.store.reservations;
  loading = this.store.loading;
  showCancelModal = signal(false);
  cancelTarget: any | null = null;

  selectedTab = signal<ReservationTab>('All');

  modalVisible = signal(false);

  ACTION_LABELS = ACTION_LABELS;
  ACTION_CLASSES = ACTION_CLASSES

  tabs: ReservationTab[] = [
    'All',
    'Pending',
    'Confirmed',
    'Completed',
    'Cancelled'
  ];

  filteredReservations = computed(() =>
    this.selectedTab() === 'All'
      ? this.reservations()
      : this.reservations().filter(r => r.status === this.selectedTab())
  );

  pagedReservations = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    const end = start + this.pageSize;

    return this.filteredReservations().slice(start, end);
  });

  totalItems = computed(() => this.filteredReservations().length);


  openMenuId = signal<string | null>(null);

  toggleMenu(reservationId: string) {
    this.openMenuId.update(current =>
      current === reservationId ? null : reservationId
    );
  }

  onAction(action: ReservationAction, reservation: any) {

    switch (action) {

      case 'Confirm':
        this.api.confirm(reservation.id).subscribe({
          next: () => this.store.refresh()
        });
        break;

      case 'Cancel':
        this.showCancelModal.set(true);
        this.cancelTarget = reservation;
        break;

      case 'NoShow':
        this.api.noShow(reservation.id).subscribe({
          next: () => this.store.refresh()
        });
        break;

      case 'Complete':
        this.api.completed(reservation.id).subscribe({
          next: () => this.store.refresh()
        });
        break;


    }
  }

  confirmCancel(reason: any) {
    if (!this.cancelTarget) return;

    this.api.cancel(this.cancelTarget.id, reason)
      .subscribe(() => {
        this.store.refresh();
        this.showCancelModal.set(false);
        this.cancelTarget = null;
      });
  }

  closeMenu() {
    this.openMenuId.set(null);
  }

  crearReserva() {
    this.modalVisible.set(true);
  }

  countByStatus(status?: ReservationStatus) {
    return status
      ? this.reservations().filter(r => r.status === status).length
      : this.reservations().length;
  }

  getAvailableActions(status: ReservationStatus): ReservationAction[] {
    return STATUS_TRANSITIONS[status];
  }

  closeModal() {
    this.modalVisible.set(false);
  }

  onCreate() {
    this.store.refresh();
    this.modalVisible.set(false);
  }
}

