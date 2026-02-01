using Microsoft.AspNetCore.Mvc;
using ChildCareClinic.API.Models.DTOs;
using ChildCareClinic.API.Services;
using PediatricianDto = ChildCareClinic.API.Services.PediatricianDto;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Authorization; 

namespace ChildCareClinic.API.Controllers
{
    [Route("api/[controller]")][ApiController]
    public class PediatriciansController : ControllerBase{ private readonly IPediatricianService _pediatricianService;
public PediatriciansController(IPediatricianService pediatricianService){
            _pediatricianService = pediatricianService;
        }

        [HttpGet] public async Task<IActionResult> GetAllPediatricians()
        {
            try{ var pediatricians = await _pediatricianService.GetAllPediatriciansAsync();
                 return Ok(new ApiResponseDto<IEnumerable<PediatricianDto>>
                { Success = true, Message = "Pediatricians retrieved successfully", Data = pediatricians
                });
            } catch (Exception ex)
            {return BadRequest(new ApiResponseDto<object>
                { Success = false, Message = ex.Message
                });
            }
        }

       
        [HttpGet("{id}")] public async Task<IActionResult> GetPediatricianById(int id)
        { try {
 var pediatrician = await _pediatricianService.GetPediatricianByIdAsync(id);
 if (pediatrician == null)  return NotFound(new { message = "Pediatrician not found" });
      return Ok(new ApiResponseDto<PediatricianDto>
                { Success = true,Message = "Pediatrician retrieved successfully", Data = pediatrician
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new ApiResponseDto<object>
                {Success = false,Message = ex.Message
                });
            }
        }

        
        [HttpGet("search")]public async Task<IActionResult> SearchPediatricians([FromQuery] string query)
        {try
            {if (string.IsNullOrWhiteSpace(query))return BadRequest(new { message = "Search query is required" });
             var pediatricians = await _pediatricianService.SearchPediatriciansAsync(query); return Ok(new ApiResponseDto<IEnumerable<PediatricianDto>>
                { Success = true, Message = "Search completed successfully", Data = pediatricians
                });
            }catch (Exception ex)
            { return BadRequest(new ApiResponseDto<object>
                { Success = false, Message = ex.Message
                });
            }
        }

       
        [HttpGet("specialization/{specialization}")]
        public async Task<IActionResult> GetBySpecialization(string specialization)
        { try{var pediatricians = await _pediatricianService.GetPediatriciansBySpecializationAsync(specialization);
                return Ok(new ApiResponseDto<IEnumerable<PediatricianDto>>
                { Success = true,Message = "Pediatricians retrieved successfully", Data = pediatricians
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

       
        [HttpGet("top-rated")]
        public async Task<IActionResult> GetTopRated([FromQuery] int count = 5)
        {
            try
            {
                var pediatricians = await _pediatricianService.GetTopRatedPediatriciansAsync(count); return Ok(new ApiResponseDto<IEnumerable<PediatricianDto>>
                {
                    Success = true,  Message = "Top-rated pediatricians retrieved successfully",  Data = pediatricians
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

       
        [HttpPost]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> CreatePediatrician([FromBody] ChildCareClinic.API.Services.CreatePediatricianDto createPediatricianDto)
        {try
            {  if (!ModelState.IsValid) return BadRequest(new { message = "Invalid pediatrician data", errors = ModelState.Values });
            var pediatrician = await _pediatricianService.CreatePediatricianAsync(createPediatricianDto);
             return CreatedAtAction(nameof(GetPediatricianById), new { id = pediatrician.Id }, 
          new ApiResponseDto<PediatricianDto>
                    {  Success = true, Message = "Pediatrician created successfully",  Data = pediatrician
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

        
        [HttpPut("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> UpdatePediatrician(int id, [FromBody] ChildCareClinic.API.Services.UpdatePediatricianDto updatePediatricianDto)
        {
            try
            {       if (!ModelState.IsValid)
                    return BadRequest(new { message = "Invalid pediatrician data", errors = ModelState.Values }); var pediatrician = await _pediatricianService.UpdatePediatricianAsync(id, updatePediatricianDto);
                
    if (pediatrician == null)
     return NotFound(new { message = "Pediatrician not found" });
      return Ok(new ApiResponseDto<PediatricianDto>
                {
        Success = true, Message = "Pediatrician updated successfully", Data = pediatrician
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new ApiResponseDto<object>
                {
                    Success = false,  Message = ex.Message
                });
            }
        }

        
        [HttpDelete("{id}")]
        [Authorize(Roles = "Admin")]
        public async Task<IActionResult> DeletePediatrician(int id)
        {
            try { var success = await _pediatricianService.DeletePediatricianAsync(id);
         if (!success) return NotFound(new { message = "Pediatrician not found" });
             return Ok(new ApiResponseDto<object>
                {  Success = true,  Message = "Pediatrician deleted successfully"
                });
            }
            catch (Exception ex)
            {
                return BadRequest(new ApiResponseDto<object>
                {
                    Success = false,  Message = ex.Message
                });
            }
        }

         [HttpPost("{id}/rate")]
 [Authorize]
 public async Task<IActionResult> RatePediatrician(int id, [FromBody] RatePediatricianDto rateDto)
{
  try
         {
     if (rateDto.Rating < 1 || rateDto.Rating > 5)   return BadRequest(new { message = "Rating must be between 1 and 5" });
         var success = await _pediatricianService.UpdatePediatricianRatingAsync(id, rateDto.Rating);
        if (!success)
       return NotFound(new { message = "Pediatrician not found" });
        return Ok(new ApiResponseDto<object>
                {
                    Success = true,   Message = "Rating submitted successfully"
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
    }
 public class RatePediatricianDto
    {
        public decimal Rating { get; set; }
    }
}