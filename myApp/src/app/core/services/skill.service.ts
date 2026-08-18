import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Skill } from '../models/skill.model';

@Injectable({ providedIn: 'root' })
export class SkillService {

  constructor(private api: ApiService) {}

  getSkills(): Observable<Skill[]> {
    return this.api.get<Skill[]>('/skills');
  }

  createSkill(data: Partial<Skill>): Observable<Skill> {
    return this.api.post<Skill>('/skills', data);
  }

  updateSkill(id: string, data: Partial<Skill>): Observable<Skill> {
    return this.api.put<Skill>(`/skills/${id}`, data);
  }

  deleteSkill(id: string): Observable<any> {
    return this.api.delete(`/skills/${id}`);
  }
}
