import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { User } from '../models/user';
import { Observable } from 'rxjs';
import { Environment } from '../../../environments/environments.development';

@Injectable({
  providedIn: 'root'
})

export class UserService {
    private readonly http = inject(HttpClient); 

    getCurrentUser(): Observable<User> {
        return this.http.get<User>(`${Environment.apiUrl}/auth/login`);
    }

}