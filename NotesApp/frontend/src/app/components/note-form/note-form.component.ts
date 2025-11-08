import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Note } from '../../models/note.model';
import { NotesService } from '../../services/notes.service';

@Component({
  selector: 'app-note-form',
  templateUrl: './note-form.component.html'
})
export class NoteFormComponent implements OnInit {
  @Input() editingNote: Note | null = null;
  @Output() saved = new EventEmitter<void>();

  form: FormGroup;
  priorities = ['Low', 'Medium', 'High'];

  constructor(private fb: FormBuilder, private notesSvc: NotesService) {
    this.form = this.fb.group({
      title: ['', [Validators.required, Validators.maxLength(200)]],
      content: ['', Validators.required],
      priority: ['Low', Validators.required]
    });
  }

  ngOnInit(): void {
    if (this.editingNote) {
      this.form.patchValue({
        title: this.editingNote.title,
        content: this.editingNote.content,
        priority: this.editingNote.priority
      });
    }
  }

  save() {
    if (this.form.invalid) return;

    const payload: Note = {
      title: this.form.value.title,
      content: this.form.value.content,
      priority: this.form.value.priority
    };

    if (this.editingNote && this.editingNote.id) {
      this.notesSvc.update(this.editingNote.id, payload).subscribe({
        next: () => {
          this.saved.emit();
        }
      });
    } else {
      this.notesSvc.create(payload).subscribe({
        next: () => {
          this.form.reset({ priority: 'Low' });
          this.saved.emit();
        }
      });
    }
  }
}
