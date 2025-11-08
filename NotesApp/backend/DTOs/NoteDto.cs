using System;
using System.ComponentModel.DataAnnotations;
using NotesApi.Models;

namespace NotesApi.DTOs
{
    public class NoteDto
    {
        public int Id { get; set; }

        [Required]
        [MaxLength(200)]
        public string Title { get; set; }

        [Required]
        public string Content { get; set; }

        public Priority Priority { get; set; }

        public DateTime CreatedAt { get; set; }

        public DateTime? UpdatedAt { get; set; }
    }
}
