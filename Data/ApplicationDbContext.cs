using Microsoft.EntityFrameworkCore;
using ChildCareClinic.API.Models.Entities;
using System;

namespace ChildCareClinic.API.Data
{
    public class ApplicationDbContext : DbContext
    { public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
            : base(options)
        {
        }
        
public DbSet<Client> Clients { get; set; } public DbSet<Pediatrician> Pediatricians { get; set; } public DbSet<Appointment> Appointments { get; set; }
 public DbSet<AppointmentChild> AppointmentChildren { get; set; }   public DbSet<Record> Records { get; set; }
 protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
 base.OnModelCreating(modelBuilder);
            
          
 modelBuilder.Entity<Appointment>()  .HasOne(a => a.Pediatrician).WithMany().HasForeignKey(a => a.PediatricianId)
                .OnDelete(DeleteBehavior.Restrict); modelBuilder.Entity<AppointmentChild>().HasOne(ac => ac.Appointment).WithMany(a => a.Children)
.HasForeignKey(ac => ac.AppointmentId) .OnDelete(DeleteBehavior.Cascade);
            
            
 modelBuilder.Entity<Pediatrician>().HasData(
      new Pediatrician {
         Id = 1,
             Name = "Dr. Malak Aziz",
         Title = "Senior Pediatrician",
              Specialization = "Neonatology & Child Development", Experience = "15 years", Education = "MD, Pediatrics - Cairo University",
         Availability = "Mon, Wed, Fri: 9 AM - 5 PM", Rating = 4.9m,
         PatientsCount = 2500,
             ImageUrl = "/assets/doctor1.jpg", Description = "Specialized in newborn care and child development disorders.",
             CreatedAt = DateTime.UtcNow, UpdatedAt = DateTime.UtcNow,
                    IsActive = true
                },
modelBuilder.Entity<Record>(entity =>{
     entity.HasIndex(e => e.Email).IsUnique(); entity.Property(e => e.Name).IsRequired(); entity.Property(e => e.Email).IsRequired();
        entity.Property(e => e.Phone).IsRequired(); entity.Property(e => e.Age).IsRequired();
            }),


  new Pediatrician{
         Id = 2,Name = "Dr. Rabab Gamal", Title = "Pediatric Cardiologist", Specialization = "Pediatric Heart Specialist",
    Experience = "12 years",Education = "MD, Cardiology - Ain Shams University", Availability = "Tue, Thu, Sat: 10 AM - 6 PM",Rating = 4.8m,
        PatientsCount = 1800,ImageUrl = "/assets/dr2.jpg", Description = "Expert in congenital heart diseases and pediatric echocardiography.",
     CreatedAt = DateTime.UtcNow,UpdatedAt = DateTime.UtcNow,
        IsActive = true
                }
            );
        }
    }
}