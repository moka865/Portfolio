import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Social } from '../models/social.model';

@Injectable({ providedIn: 'root' })
export class SocialService {

  constructor(private api: ApiService) {}

  getSocials(): Observable<Social[]> {
    return this.api.get<Social[]>('/socials');
  }

  createSocial(data: Partial<Social>): Observable<Social> {
    return this.api.post<Social>('/socials', data);
  }

  updateSocial(id: string, data: Partial<Social>): Observable<Social> {
    return this.api.put<Social>(`/socials/${id}`, data);
  }

  deleteSocial(id: string): Observable<any> {
    return this.api.delete(`/socials/${id}`);
  }
}
