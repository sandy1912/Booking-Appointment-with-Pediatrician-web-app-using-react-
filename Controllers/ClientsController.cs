using Microsoft.AspNetCore.Mvc;
using ChildCareClinic.API.Models.DTOs;
using ChildCareClinic.API.Services;
using Microsoft.AspNetCore.Authorization;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using System.Security.Claims;

namespace ChildCareClinic.API.Controllers
{
    [Route("api/[controller]")] [ApiController]  [Authorize] 
     public class ClientsController : ControllerBase  {
        private readonly IClientService _clientService; public ClientsController(IClientService clientService)
        {  _clientService = clientService;
        }

       
 [HttpGet]  [Authorize(Roles = "Admin")] public async Task<IActionResult> GetAllClients()
        {
            try {var clients = await _clientService.GetAllClientsAsync();
                  return Ok(new ApiResponseDto<IEnumerable<ClientDto>>
                {Success = true, Message = "Clients retrieved successfully", Data = clients
                });
            }
            catch (Exception ex)
            {
        return BadRequest(new ApiResponseDto<object>
                {  Success = false, Message = ex.Message
                });
            }
        }

       
        [HttpGet("{id}")]  public async Task<IActionResult> GetClientById(int id)  {
            try  {  if (!IsAuthorizedToViewClient(id))
         return Forbid();  var client = await _clientService.GetClientByIdAsync(id);
     if (client == null)
    return NotFound(new { message = "Client not found" });
     return Ok(new ApiResponseDto<ClientDto>
                { Success = true, Message = "Client retrieved successfully",  Data = client
                });
            }  catch (Exception ex)
            {  return BadRequest(new ApiResponseDto<object>
                {
                    Success = false,
                    Message = ex.Message
                });
            }
        }

       
        [HttpGet("profile")]  public async Task<IActionResult> GetCurrentClientProfile()
        {
            try  {  var clientId = GetCurrentClientId();
                if (clientId == 0)
     return Unauthorized();  var client = await _clientService.GetClientByIdAsync(clientId);
                
                if (client == null)
    return NotFound(new { message = "Client not found" });  return Ok(new ApiResponseDto<ClientDto>
                {  Success = true,  Message = "Profile retrieved successfully",  Data = client
                });
            }  catch (Exception ex)
            {  return BadRequest(new ApiResponseDto<object>
                {   Success = false,  Message = ex.Message
                });
            }
        }

        
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateClient(int id, [FromBody] UpdateClientDto updateClientDto) {
            try {
               
                if (!IsAuthorizedToUpdateClient(id))  return Forbid();

var updatedClient = await _clientService.UpdateClientAsync(id, updateClientDto);
 if (updatedClient == null)   return NotFound(new { message = "Client not found" });
         return Ok(new ApiResponseDto<ClientDto>
                {  Success = true,Message = "Client updated successfully", Data = updatedClient
                });
            }  catch (Exception ex)
            {
                return BadRequest(new ApiResponseDto<object>
                { Success = false,  Message = ex.Message
                });
            }
        }

       
        [HttpDelete("{id}")]  [Authorize(Roles = "Admin")]   public async Task<IActionResult> DeleteClient(int id)
        {
            try {   var success = await _clientService.DeleteClientAsync(id);
                 if (!success)  return NotFound(new { message = "Client not found" }); return Ok(new ApiResponseDto<object>
                {
         Success = true, Message = "Client deleted successfully"
                });
            }
            catch (Exception ex)
            { return BadRequest(new ApiResponseDto<object>
                {  Success = false,  Message = ex.Message
                });
            }
        }

        [HttpGet("search")]
        [Authorize(Roles = "Admin")]  public async Task<IActionResult> SearchClients([FromQuery] string query)
        {
            try
            { if (string.IsNullOrWhiteSpace(query))    return BadRequest(new { message = "Search query is required" });
  var clients = await _clientService.SearchClientsAsync(query);
                 return Ok(new ApiResponseDto<IEnumerable<ClientDto>>
                {
                    Success = true, Message = "Search completed successfully", Data = clients
                });
            }
            catch (Exception ex)
            { return BadRequest(new ApiResponseDto<object>
                {  Success = false, Message = ex.Message
                });
            }
        }

        
        private int GetCurrentClientId()
        {
            var userIdClaim = User.FindFirst("userId"); if (userIdClaim != null && int.TryParse(userIdClaim.Value, out int userId)) return userId;
            
            return 0;
        }

        private string GetCurrentUserRole(){
 var roleClaim = User.FindFirst(ClaimTypes.Role); return roleClaim?.Value;
        }

        private bool IsAuthorizedToViewClient(int clientId)
        { var currentClientId = GetCurrentClientId(); var currentUserRole = GetCurrentUserRole(); return currentUserRole == "Admin" || currentClientId == clientId;
        }

        private bool IsAuthorizedToUpdateClient(int clientId)
        {
            var currentClientId = GetCurrentClientId();var currentUserRole = GetCurrentUserRole();return currentUserRole == "Admin" || currentClientId == clientId;
        }
    }
}