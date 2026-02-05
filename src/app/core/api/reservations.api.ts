import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { CreateReservationRequest } from '../models/reservation.model';

@Injectable({
    providedIn: 'root'
})
export class ReservationsApiService {

    private readonly endpoint = '/reservations';

    constructor(private api: ApiService) { }

    getAll(): Observable<any[]> {
        return this.api.get<any[]>(this.endpoint);
    }

    getById(id: string): Observable<any> {
        return this.api.get<any>(`${this.endpoint}/${id}`);
    }

    create(
        request: CreateReservationRequest
    ): Observable<void> {
        return this.api.post<void>(this.endpoint, request);
    }

    confirm(id: string): Observable<void> {
        return this.api.post<void>(`${this.endpoint}/${id}/confirm`, {});
    }

    cancel(id: string, reason: string): Observable<void> {
        return this.api.post<void>(
            `${this.endpoint}/${id}/cancel`,
            { reason }
        );
    }

    noShow(id: string): Observable<void> {
        return this.api.post<void>(
            `${this.endpoint}/${id}/no-show`,
            {}
        );
    }

    completed(id: string): Observable<void> {
        return this.api.post<void>(
            `${this.endpoint}/${id}/complete`,
            {}
        );
    }
}
