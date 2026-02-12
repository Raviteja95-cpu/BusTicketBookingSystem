import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface BookingRequest {
    travelDate: string;
    mobileNumber: string;
    seatNumbers: string[];
}

export interface BookingResponse {
    bookingId: string;
    travelDate: string;
    mobileNumber: string;
    seatNumbers: string[];
    isBoarded: boolean;
    boardingSequence: number;
}

@Injectable({
    providedIn: 'root'
})
export class BookingService {
    private apiUrl = 'http://localhost:5253/api/booking'; // Updated Backend port

    constructor(private http: HttpClient) { }

    createBooking(request: BookingRequest): Observable<any> {
        return this.http.post<any>(this.apiUrl, request);
    }

    getBoardingList(date: string): Observable<BookingResponse[]> {
        return this.http.get<BookingResponse[]>(`${this.apiUrl}?date=${date}`);
    }

    markAsBoarded(bookingId: string): Observable<any> {
        return this.http.post(`${this.apiUrl}/${bookingId}/board`, {});
    }
}
