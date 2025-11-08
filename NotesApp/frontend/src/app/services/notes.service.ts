import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Note } from '../models/note.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NotesService {
  private api = '/api/notes';

  constructor(private http: HttpClient) { }

  getAll(): Observable<Note[]> {
    return this.http.get<Note[]>(this.api);
  }

  get(id: number) {
    return this.http.get<Note>(`${this.api}/${id}`);
  }

  create(note: Note) {
    return this.http.post<Note>(this.api, note);
  }

  update(id: number, note: Note) {
    return this.http.put<Note>(`${this.api}/${id}`, note);
  }

  delete(id: number) {
    return this.http.delete(`${this.api}/${id}`);
  }
}
