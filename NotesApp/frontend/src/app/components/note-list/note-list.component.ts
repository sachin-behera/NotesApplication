import { Component, OnInit } from '@angular/core';
import { Note } from '../../models/note.model';
import { NotesService } from '../../services/notes.service';

@Component({
  selector: 'app-note-list',
  templateUrl: './note-list.component.html'
})
export class NoteListComponent implements OnInit {
  notes: Note[] = [];
  loading = false;

  constructor(private notesSvc: NotesService) {}

  ngOnInit(): void {
    this.load();
  }

  load() {
    this.loading = true;
    this.notesSvc.getAll().subscribe({
      next: ns => {
        this.notes = ns;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  onSaved() {
    this.load();
  }
}
