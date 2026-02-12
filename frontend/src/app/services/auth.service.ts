import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private apiUrl = 'http://localhost:5253/api/auth';
    private currentUserSubject = new BehaviorSubject<any>(null);

    constructor(private http: HttpClient) {
        const token = localStorage.getItem('token');
        if (token) {
            this.currentUserSubject.next({ token });
        }
    }

    login(username: string, password: string): Observable<any> {
        return this.http.post<any>(`${this.apiUrl}/login`, { username, password })
            .pipe(tap(res => {
                if (res.token) {
                    localStorage.setItem('token', res.token);
                    this.currentUserSubject.next(res);
                }
            }));
    }

    logout() {
        localStorage.removeItem('token');
        this.currentUserSubject.next(null);
    }

    getToken(): string | null {
        return localStorage.getItem('token');
    }

    get isLoggedIn(): boolean {
        return !!this.currentUserSubject.value;
    }
}
