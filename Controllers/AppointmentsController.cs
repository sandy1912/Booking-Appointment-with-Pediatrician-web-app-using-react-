using Microsoft.AspNetCore.Mvc;
using ChildCareClinic.API.Models.DTOs;
using ChildCareClinic.API.Services;
using AppointmentDto = ChildCareClinic.API.Services.AppointmentDto;
using Microsoft.AspNetCore.Authorization;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using System.Security.Claims;

namespace ChildCareClinic.API.Controllers
{
    [Route("api/[controller]")][ApiController] [Authorize] 
public class AppointmentsController : ControllerBase {
private readonly IAppointmentService _appointmentService;
public AppointmentsController(IAppointmentService appointmentService){
     _appointmentService = appointmentService;
        }

        [HttpGet][Authorize(Roles = "Admin")]
     public async Task<IActionResult> GetAllAppointments(){
try{  
    var appointments = await _appointmentService.GetUpcomingAppointmentsAsync();
                return Ok(new ApiResponseDto<IEnumerable<AppointmentDto>> {
        Success = true,Message = "Appointments retrieved successfully",
        Data = appointments
                });
    }catch (Exception ex){
    return BadRequest(new ApiResponseDto<object>{
          Success = false,
      Message = ex.Message });
            }
        }
 [HttpGet("{id}")] public async Task<IActionResult> GetAppointmentById(int id) {
     try {
    var appointment = await _appointmentService.GetAppointmentByIdAsync(id);
                if (appointment == null)
return NotFound(new { message = "Appointment not found" });
 if (!IsAuthorizedToViewAppointment(appointment))
                    return Forbid();
             return Ok(new ApiResponseDto<AppointmentDto>
                { Success = true, Message = "Appointment retrieved successfully", Data = appointment
                }); }
 catch (Exception ex){
                return BadRequest(new ApiResponseDto<object>
                { Success = false, Message = ex.Message
                });
            }
        }
[HttpGet("my-appointments")]  public async Task<IActionResult> GetMyAppointments() {
            try{
     var clientId = GetCurrentClientId();
         if (clientId == 0)
      return Unauthorized();
      var appointments = await _appointmentService.GetClientAppointmentsAsync(clientId);
    return Ok(new ApiResponseDto<IEnumerable<AppointmentDto>>  {
     Success = true,Message = "Appointments retrieved successfully", Data = appointments
                });
            }
            catch (Exception ex){
     return BadRequest(new ApiResponseDto<object>{
         Success = false, Message = ex.Message
                });
            }
        }

       [HttpGet("pediatrician/{pediatricianId}")] [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetPediatricianAppointments(int pediatricianId){
      try{
    var appointments = await _appointmentService.GetPediatricianAppointmentsAsync(pediatricianId);
    return Ok(new ApiResponseDto<IEnumerable<AppointmentDto>>{
      Success = true,  Message = "Appointments retrieved successfully", Data = appointments
                });
            }
            catch (Exception ex)
            {return BadRequest(new ApiResponseDto<object>
                {Success = false,Message = ex.Message
                });
            }
        }

       [HttpGet("today")][Authorize(Roles = "Admin")]
    public async Task<IActionResult> GetTodayAppointments(){
         try{
    var appointments = await _appointmentService.GetTodayAppointmentsAsync();
    return Ok(new ApiResponseDto<IEnumerable<AppointmentDto>>
                { Success = true, Message = "Today's appointments retrieved successfully", Data = appointments
                });
            }catch (Exception ex)
            { return BadRequest(new ApiResponseDto<object>
                { Success = false, Message = ex.Message
                });
            }
        }

        [HttpPost]public async Task<IActionResult> CreateAppointment([FromBody] CreateAppointmentDto createAppointmentDto)
        {try
            {
         if (!ModelState.IsValid)
         return BadRequest(new { message = "Invalid appointment data", errors = ModelState.Values });
         var clientId = GetCurrentClientId();
         if (clientId == 0)
        return Unauthorized();
       createAppointmentDto.ClientId = clientId;
       var appointment = await _appointmentService.CreateAppointmentAsync(createAppointmentDto);
    return CreatedAtAction(nameof(GetAppointmentById), new { id = appointment.Id },  new ApiResponseDto<AppointmentDto>
            { Success = true,Message = "Appointment created successfully",Data = appointment
                    });
            }
            catch (Exception ex)
            {
                return BadRequest(new ApiResponseDto<object>
                {
                    Success = false,
                    Message = ex.Message
                });
            }
        }

        
        [HttpPut("{id}/status")]public async Task<IActionResult> UpdateAppointmentStatus(int id, [FromBody] UpdateAppointmentStatusDto statusDto)
        {
            try
            {   var appointment = await _appointmentService.GetAppointmentByIdAsync(id);
                if (appointment == null)
                    return NotFound(new { message = "Appointment not found" });
 if (!IsAuthorizedToUpdateAppointment(appointment)) return Forbid();

               
                if (GetCurrentUserRole() == "Client" && statusDto.Status != "cancelled")
                    return Forbid(); var updatedAppointment = await _appointmentService.UpdateAppointmentStatusAsync(id, statusDto.Status);
                return Ok(new ApiResponseDto<AppointmentDto>
                { Success = true, Message = $"Appointment {statusDto.Status} successfully", Data = updatedAppointment
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new ApiResponseDto<object>
                {Success = false,Message = ex.Message
                });
            }
        }

       
        [HttpPost("{id}/cancel")]
        public async Task<IActionResult> CancelAppointment(int id)
        {
            try{  var appointment = await _appointmentService.GetAppointmentByIdAsync(id);  if (appointment == null)
                    return NotFound(new { message = "Appointment not found" });  if (!IsAuthorizedToUpdateAppointment(appointment))
                    return Forbid();
             var success = await _appointmentService.CancelAppointmentAsync(id);  if (!success)
                    return BadRequest(new { message = "Cannot cancel past appointments" });
                 return Ok(new ApiResponseDto<object>
                {
                    Success = true,
    Message = "Appointment cancelled successfully"
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new ApiResponseDto<object>
                {
         Success = false,
                    Message = ex.Message
                });
            }
        }

       
        [HttpPut("{id}/reschedule")]
        public async Task<IActionResult> RescheduleAppointment(int id, [FromBody] RescheduleAppointmentDto rescheduleDto)
        {
            try
            { var appointment = await _appointmentService.GetAppointmentByIdAsync(id);
                if (appointment == null)
                    return NotFound(new { message = "Appointment not found" });

               if (!IsAuthorizedToUpdateAppointment(appointment))
     return Forbid();

    var success = await _appointmentService.RescheduleAppointmentAsync(id, rescheduleDto.NewDate, rescheduleDto.NewTime);
                
 if (!success)  return BadRequest(new { message = "Time slot not available" });
    return Ok(new ApiResponseDto<object>
                {
        Success = true,  Message = "Appointment rescheduled successfully"
                });
            }
catch (Exception ex)  {
  return BadRequest(new ApiResponseDto<object>
                { Success = false,  Message = ex.Message
                });
            }
        }

        [HttpGet("availability/{pediatricianId}")]
        public async Task<IActionResult> GetAvailableTimeSlots(int pediatricianId, [FromQuery] DateTime date)
        { try
            { if (date < DateTime.Today)
                    return BadRequest(new { message = "Cannot check availability for past dates" });
                    var timeSlots = await _appointmentService.GetAvailableTimeSlotsAsync(pediatricianId, date);
                   return Ok(new ApiResponseDto<IEnumerable<TimeSlotDto>>
                {  Success = true,  Message = "Available time slots retrieved successfully",
                    Data = timeSlots
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new ApiResponseDto<object>
                {
                    Success = false, Message = ex.Message
                });
            }
        }

       
        [HttpGet("statistics")]  [Authorize(Roles = "Admin")]
        public async Task<IActionResult> GetAppointmentStatistics()
        {
            try
            { var statistics = await _appointmentService.GetAppointmentStatisticsAsync();
            return Ok(new ApiResponseDto<AppointmentStatisticsDto>
                { Success = true,
                    Message = "Statistics retrieved successfully",
                    Data = statistics
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new ApiResponseDto<object>
                {
                    Success = false,
                    Message = ex.Message
                });
            }
        }
private int GetCurrentClientId()
        {
            var userIdClaim = User.FindFirst("userId"); if (userIdClaim != null && int.TryParse(userIdClaim.Value, out int userId))
                return userId;
    return 0;
        }
private string GetCurrentUserRole(){
            var roleClaim = User.FindFirst(ClaimTypes.Role);
            return roleClaim?.Value ?? "Client"; }

        private bool IsAuthorizedToViewAppointment(ChildCareClinic.API.Services.AppointmentDto appointment){  var currentClientId = GetCurrentClientId();
var currentUserRole = GetCurrentUserRole();
     return currentUserRole == "Admin" || appointment.ClientId == currentClientId;
        }

        private bool IsAuthorizedToUpdateAppointment(ChildCareClinic.API.Services.AppointmentDto appointment) {
            var currentClientId = GetCurrentClientId();
            var currentUserRole = GetCurrentUserRole();
            return currentUserRole == "Admin" || appointment.ClientId == currentClientId;
        }
    }

    
    public class UpdateAppointmentStatusDto {
        public string Status { get; set; }
    }

    public class RescheduleAppointmentDto{
        public DateTime NewDate { get; set; }
        public TimeSpan NewTime { get; set; }
    }
}