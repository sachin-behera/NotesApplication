using System.Collections.Generic;
using System.Threading.Tasks;
using NotesApi.DTOs;

namespace NotesApi.Services
{
    public interface INoteService
    {
        Task<IEnumerable<NoteDto>> GetAllAsync();
        Task<NoteDto> GetAsync(int id);
        Task<NoteDto> CreateAsync(NoteDto dto);
        Task<NoteDto> UpdateAsync(int id, NoteDto dto);
        Task<bool> DeleteAsync(int id);
    }
}
