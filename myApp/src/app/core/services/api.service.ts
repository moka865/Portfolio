import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environment';

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  get<T>(endpoint: string): Observable<T> {
    return this.http.get<ApiResponse<T>>(`${this.baseUrl}${endpoint}`)
      .pipe(map(res => res.data));
  }

  post<T>(endpoint: string, body: any): Observable<T> {
    return this.http.post<ApiResponse<T>>(`${this.baseUrl}${endpoint}`, body)
      .pipe(map(res => res.data));
  }

  put<T>(endpoint: string, body: any): Observable<T> {
    return this.http.put<ApiResponse<T>>(`${this.baseUrl}${endpoint}`, body)
      .pipe(map(res => res.data));
  }

  delete(endpoint: string): Observable<any> {
    return this.http.delete<ApiResponse<any>>(`${this.baseUrl}${endpoint}`);
  }

  upload(endpoint: string, formData: FormData): Observable<any> {
    return this.http.post<ApiResponse<any>>(`${this.baseUrl}${endpoint}`, formData)
      .pipe(map(res => res.data));
  }
}
