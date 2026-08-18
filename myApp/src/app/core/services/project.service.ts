import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from './api.service';
import { Project } from '../models/project.model';

@Injectable({ providedIn: 'root' })
export class ProjectService {

  constructor(private api: ApiService) {}

  getProjects(): Observable<Project[]> {
    return this.api.get<Project[]>('/projects');
  }

  createProject(data: Partial<Project>): Observable<Project> {
    return this.api.post<Project>('/projects', data);
  }

  updateProject(id: string, data: Partial<Project>): Observable<Project> {
    return this.api.put<Project>(`/projects/${id}`, data);
  }

  deleteProject(id: string): Observable<any> {
    return this.api.delete(`/projects/${id}`);
  }
}
