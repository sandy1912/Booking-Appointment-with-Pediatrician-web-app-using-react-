namespace ChildCareClinic.API.Models.DTOs
{
    public class ApiResponseDto<T>
    {
        public bool Success { get; set; }
        public string? Message { get; set; }
        public T? Data { get; set; }
    }

    public class ApiResponseDto
    {
        public bool Success { get; set; }
        public string? Message { get; set; }
    }
}