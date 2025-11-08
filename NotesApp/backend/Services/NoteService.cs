using Microsoft.EntityFrameworkCore;
using NotesApi.Data;
using NotesApi.DTOs;
using NotesApi.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace NotesApi.Services
{
    public class NoteService : INoteService
    {
        private readonly AppDbContext _db;

        public NoteService(AppDbContext db)
        {
            _db = db;
        }

        public async Task<NoteDto> CreateAsync(NoteDto dto)
        {
            var note = new Note
            {
                Title = dto.Title,
                Content = dto.Content,
                Priority = dto.Priority,
                CreatedAt = DateTime.UtcNow
            };

            _db.Notes.Add(note);
            await _db.SaveChangesAsync();

            dto.Id = note.Id;
            dto.CreatedAt = note.CreatedAt;
            return dto;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var note = await _db.Notes.FindAsync(id);
            if (note == null) return false;
            _db.Notes.Remove(note);
            await _db.SaveChangesAsync();
            return true;
        }

        public async Task<IEnumerable<NoteDto>> GetAllAsync()
        {
            return await _db.Notes
                .OrderByDescending(n => n.CreatedAt)
                .Select(n => new NoteDto
                {
                    Id = n.Id,
                    Title = n.Title,
                    Content = n.Content,
                    Priority = n.Priority,
                    CreatedAt = n.CreatedAt,
                    UpdatedAt = n.UpdatedAt
                })
                .ToListAsync();
        }

        public async Task<NoteDto> GetAsync(int id)
        {
            var n = await _db.Notes.FindAsync(id);
            if (n == null) return null;
            return new NoteDto
            {
                Id = n.Id,
                Title = n.Title,
                Content = n.Content,
                Priority = n.Priority,
                CreatedAt = n.CreatedAt,
                UpdatedAt = n.UpdatedAt
            };
        }

        public async Task<NoteDto> UpdateAsync(int id, NoteDto dto)
        {
            var note = await _db.Notes.FindAsync(id);
            if (note == null) return null;

            note.Title = dto.Title;
            note.Content = dto.Content;
            note.Priority = dto.Priority;
            note.UpdatedAt = DateTime.UtcNow;

            _db.Notes.Update(note);
            await _db.SaveChangesAsync();

            dto.UpdatedAt = note.UpdatedAt;
            dto.CreatedAt = note.CreatedAt;
            dto.Id = note.Id;
            return dto;
        }
    }
}
