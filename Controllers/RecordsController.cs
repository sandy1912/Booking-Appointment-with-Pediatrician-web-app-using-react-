// Controllers/RecordsController.cs
using Microsoft.AspNetCore.Mvc;
using ChildCareClinic.API.Models.DTOs;
using ChildCareClinic.API.Services;
using System;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace ChildCareClinic.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class RecordsController : ControllerBase
    {
        private readonly IRecordService _recordService;

        public RecordsController(IRecordService recordService)
        {
            _recordService = recordService;
        }

 [HttpGet]
        public async Task<IActionResult> GetAllRecords()
        {
            try
            {  var records = await _recordService.GetAllRecordsAsync();
                return Ok(new ApiResponseDto<IEnumerable<RecordDto>>
                {
                    Success = true,
                    Message = "Records retrieved successfully",
                    Data = records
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

        [HttpGet("{id}")]
        public async Task<IActionResult> GetRecordById(int id)
        {
            try
            {
                var record = await _recordService.GetRecordByIdAsync(id);
                
                if (record == null)
                    return NotFound(new ApiResponseDto<object>
                    {
                        Success = false,
                        Message = "Record not found"
                    });

                return Ok(new ApiResponseDto<RecordDto>
                {
                    Success = true,
                    Message = "Record retrieved successfully",
                    Data = record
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

        [HttpPost]
        public async Task<IActionResult> CreateRecord([FromBody] CreateRecordDto createRecordDto)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(new ApiResponseDto<object>
                    {
                        Success = false,
                        Message = "Invalid data",
                        Data = ModelState.Values
                    });

                var record = await _recordService.CreateRecordAsync(createRecordDto);
                
                return CreatedAtAction(nameof(GetRecordById), new { id = record.Id }, 
                    new ApiResponseDto<RecordDto>
                    {
                        Success = true,
                        Message = "Record created successfully",
                        Data = record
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

       
        [HttpPut("{id}")]
        public async Task<IActionResult> UpdateRecord(int id, [FromBody] UpdateRecordDto updateRecordDto)
        {
            try
            {
                if (!ModelState.IsValid)
                    return BadRequest(new ApiResponseDto<object>
                    {
                        Success = false,
                        Message = "Invalid data",
                        Data = ModelState.Values
                    });

                var record = await _recordService.UpdateRecordAsync(id, updateRecordDto);
                
                if (record == null)
                    return NotFound(new ApiResponseDto<object>
                    {
                        Success = false,
                        Message = "Record not found"
                    });

                return Ok(new ApiResponseDto<RecordDto>
                {
                    Success = true,
                    Message = "Record updated successfully",
                    Data = record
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

       
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteRecord(int id)
        {
            try
            {
                var success = await _recordService.DeleteRecordAsync(id);
                
                if (!success)
                    return NotFound(new ApiResponseDto<object>
                    {
                        Success = false,
                        Message = "Record not found"
                    });

                return Ok(new ApiResponseDto<object>
                {
                    Success = true,
                    Message = "Record deleted successfully"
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
}