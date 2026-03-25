import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private baseUrl = 'http://localhost:8081/api/login';

  constructor(private http: HttpClient) {}

  login(data: any): Observable<any> {
     console.log('CALLING SPRING BOOT API', data);
    return this.http.post(`${this.baseUrl}`, data);
  }
}
