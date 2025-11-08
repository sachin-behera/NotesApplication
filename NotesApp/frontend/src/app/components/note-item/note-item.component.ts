import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Note } from '../../models/note.model';
import { NotesService } from '../../services/notes.service';

@Component({
  selector: 'app-note-item',
  templateUrl: './note-item.component.html'
})
export class NoteItemComponent {
  @Input() note!: Note;
  @Output() refresh = new EventEmitter<void>();

  editing = false;

  constructor(private notesSvc: NotesService) {}

  delete() {
    if (!this.note.id) return;
    if (!confirm('Delete this note?')) return;
    this.notesSvc.delete(this.note.id).subscribe({
      next: () => this.refresh.emit()
    });
  }

  toggleEdit() {
    this.editing = !this.editing;
  }

  onSaved() {
    this.editing = false;
    this.refresh.emit();
  }

  priorityClass(): string {
    switch (this.note.priority) {
      case 'High': return 'priority-high';
      case 'Medium': return 'priority-medium';
      default: return 'priority-low';
    }
  }
}
