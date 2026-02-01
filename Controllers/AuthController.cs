using Microsoft.AspNetCore.Mvc;
using ChildCareClinic.API.Models.DTOs;
using ChildCareClinic.API.Services;
using Microsoft.AspNetCore.Authorization;
using System;
using System.Threading.Tasks;
using System.Security.Claims;
using Microsoft.EntityFrameworkCore;
using ChildCareClinic.API.Data;
using ChildCareClinic.API.Models.Entities;
using BCrypt.Net;

namespace ChildCareClinic.API.Controllers
{
    [Route("api/[controller]")][ApiController]
    public class AuthController : ControllerBase {
 private readonly IAuthService _authService;  private readonly ApplicationDbContext _context;

public AuthController(IAuthService authService, ApplicationDbContext context){
          
          
            _authService = authService;
            _context = context;
        }





       
        [HttpPost("register")] public async Task<IActionResult> Register([FromBody] RegisterDto registerDto){
            try{
                Console.WriteLine($" Registration attempt for: {registerDto.Email}");
                if (!ModelState.IsValid)
                {return BadRequest(new { 
                        success = false, message = "Validation failed", 
                        errors = ModelState 
                    });
                }

                 var existingUser = await _context.Clients.FirstOrDefaultAsync(c => c.Email.ToLower() == registerDto.Email.ToLower());
                
 if (existingUser != null) {
     return Conflict(new {   success = false,  message = "Email already exists" 
                    });
                }

              
 var client = new Client {
   Email = registerDto.Email,   PasswordHash = BCrypt.Net.BCrypt.HashPassword(registerDto.Password),  FirstName = registerDto.FirstName,
      LastName = registerDto.LastName, PhoneNumber = registerDto.PhoneNumber,
     UserType = registerDto.UserType ?? "Client", 
    CreatedAt = DateTime.UtcNow,
     IsActive = true
                };

         _context.Clients.Add(client);
      await _context.SaveChangesAsync();

                Console.WriteLine($" User registered: {client.Email}");

var token = _authService.GenerateJwtToken(client); return Ok(new
                {
        success = true,message = "Registration successful",
        data = new
                    {
                 token = token,
              client = new
                        {
             id = client.Id, email = client.Email,
             firstName = client.FirstName, lastName = client.LastName,
          userType = client.UserType,phoneNumber = client.PhoneNumber
                        }
                    }
                });
            }
            catch (Exception ex)
            {
                Console.WriteLine($" Registration error: {ex.Message}");
                return StatusCode(500, new { 
                    success = false, 
                    message = "An error occurred during registration" 
                });
            }
        }

        [HttpPost("login")]  public async Task<IActionResult> Login([FromBody] LoginDto loginDto)
        {
            try{
     if (!ModelState.IsValid) return BadRequest(new { message = "Invalid login data" });
        var loginResponse = await _authService.LoginAsync(loginDto);
                
     if (loginResponse == null || !loginResponse.Success)
     return Unauthorized(new { success = false, message = loginResponse?.Message ?? "Invalid email or password" 
                    });
       return Ok(new ApiResponseDto<LoginResponseDto>
                {  Success = true, Message = "Login successful", Data = loginResponse
                });
            }catch (Exception ex)
            { return BadRequest(new ApiResponseDto<object>
                {Success = false, Message = ex.Message
                });
            }
        }

        
        [HttpPost("change-password")]
        [Authorize]
        public async Task<IActionResult> ChangePassword([FromBody] ChangePasswordDto changePasswordDto)
        {
            try
            { var clientId = GetCurrentClientId(); if (clientId == 0)
      return Unauthorized(new { message = "User not authenticated" });
           if (changePasswordDto.NewPassword != changePasswordDto.ConfirmNewPassword)
                    return BadRequest(new { message = "Passwords do not match" });
var success = await _authService.ChangePasswordAsync(   clientId, 
       changePasswordDto.CurrentPassword, changePasswordDto.NewPassword);

    if (!success)  return BadRequest(new { message = "Current password is incorrect" });
 return Ok(new ApiResponseDto<object> {
         Success = true, Message = "Password changed successfully"
                });
            }
            catch (Exception ex)
            { return BadRequest(new ApiResponseDto<object>
                {
                    Success = false,
                    Message = ex.Message
                });
            }
        }
       [HttpPost("forgot-password")]  public async Task<IActionResult> ForgotPassword([FromBody] ForgotPasswordDto forgotPasswordDto)
        { try {  var success = await _authService.ResetPasswordAsync(forgotPasswordDto.Email);
        if (!success)    return BadRequest(new { message = "Email not found" });
          return Ok(new ApiResponseDto<object>
                { Success = true, Message = "Password reset instructions sent to your email"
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
 {   var userIdClaim = User.FindFirst("userId") ?? User.FindFirst(ClaimTypes.NameIdentifier);  if (userIdClaim != null && int.TryParse(userIdClaim.Value, out int userId))
     return userId;
        return 0;
        }
    }

   public class ChangePasswordDto{
 public string CurrentPassword { get; set; }  public string NewPassword { get; set; }  public string ConfirmNewPassword { get; set; }
    }

    public class ForgotPasswordDto{
        public string Email { get; set; }
    }
}