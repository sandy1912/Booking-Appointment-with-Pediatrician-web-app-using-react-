using System.ComponentModel.DataAnnotations;

namespace ChildCareClinic.API.Models.DTOs
{
    public class CreateClientDto
    {
        [Required]
        [EmailAddress]
        public string Email { get; set; }

        [Required]
        [MinLength(6)]
        public string Password { get; set; }

        [Required]
        [Compare("Password")]
        public string ConfirmPassword { get; set; }

        [Required]
        public string FirstName { get; set; }

        [Required]
        public string LastName { get; set; }

        [Phone]
        public string? PhoneNumber { get; set; }

        public string? UserType { get; set; } = "Client"; // Default to Client
    }
}