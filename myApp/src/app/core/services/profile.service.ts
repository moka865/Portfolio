import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Profile } from '../models/profile.model';

@Injectable({ providedIn: 'root' })
export class ProfileService {

  constructor(private api: ApiService) {}

  getProfile(): Observable<Profile> {
    return this.api.get<Profile>('/profile');
  }

  updateProfile(data: Partial<Profile>): Observable<Profile> {
    return this.api.put<Profile>('/profile', data);
  }
}
