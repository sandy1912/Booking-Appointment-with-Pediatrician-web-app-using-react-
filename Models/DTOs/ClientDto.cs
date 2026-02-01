using System;

namespace ChildCareClinic.API.Models.DTOs
{
    public class ClientDto
    {
        public int Id { get; set; }
        public string? Email { get; set; }
        public string? FirstName { get; set; }
        public string? LastName { get; set; }
        public string? PhoneNumber { get; set; }
        public string? UserType { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? LastLogin { get; set; }
        public bool IsActive { get; set; }
        
        
        public string FullName => $"{FirstName} {LastName}".Trim();
    }
}