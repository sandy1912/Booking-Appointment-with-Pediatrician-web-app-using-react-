using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;

namespace ChildCareClinic.API.Models.DTOs
{
    public class AppointmentDto
    {
        public string AppointmentId { get; set; }
        
        [Required]
        public int PediatricianId { get; set; }
        
        [Required]
        public string ParentName { get; set; }
        
        [Required]
        [Phone]
        public string ParentPhone { get; set; }
        
        [Required]
        [EmailAddress]
        public string ParentEmail { get; set; }
        
        [Required]
        [FutureDate]
        public DateTime AppointmentDate { get; set; }
        
        [Required]
        public TimeSpan AppointmentTime { get; set; }
        
        [Required]
        public string AppointmentType { get; set; }
        
        [Required]
        public string Reason { get; set; }
        
        public List<ChildDto> Children { get; set; }
    }
    
    public class ChildDto
    {
        [Required]
        public string? Name { get; set; }
        
        [Required]
        [Range(0, 18)]
        public int Age { get; set; }
        
        [Required]
        public string? Gender { get; set; }
        
        public decimal? Weight { get; set; }
        
        public int? Height { get; set; }
        
        public string? MedicalHistory { get; set; }
        
        public string? CurrentSymptoms { get; set; }
    }
    
    
    public class FutureDateAttribute : ValidationAttribute
    {
        public override bool IsValid(object? value)
        {
            if (value is DateTime dateTime)
            {
                return dateTime > DateTime.Today;
            }
            return false;
        }
        
        public override string FormatErrorMessage(string name)
        {
            return $"{name} must be a future date.";
        }
    }
}