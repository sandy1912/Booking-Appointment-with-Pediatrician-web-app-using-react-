using Microsoft.AspNetCore.Mvc;

namespace ChildCareClinic.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class HealthController : ControllerBase
    { [HttpGet]
        public IActionResult Get()
        { return Ok(new { status = "ok", message = "API is running" }); }
    }
}
