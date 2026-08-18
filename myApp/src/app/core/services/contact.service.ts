import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { ContactMessage } from '../models/contact.model';

@Injectable({ providedIn: 'root' })
export class ContactService {

  constructor(private api: ApiService) {}

  submitMessage(data: { name: string; email: string; message: string }): Observable<ContactMessage> {
    return this.api.post<ContactMessage>('/contact', data);
  }

  getMessages(): Observable<ContactMessage[]> {
    return this.api.get<ContactMessage[]>('/contact');
  }

  toggleRead(id: string): Observable<ContactMessage> {
    return this.api.put<ContactMessage>(`/contact/${id}/read`, {});
  }

  deleteMessage(id: string): Observable<any> {
    return this.api.delete(`/contact/${id}`);
  }
}
