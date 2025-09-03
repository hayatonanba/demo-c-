using Microsoft.AspNetCore.Mvc;

namespace Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class MessagesController : ControllerBase
{
    private static readonly List<string> _messages = new();

    [HttpGet]
    public ActionResult<IEnumerable<string>> Get() => _messages;

    [HttpPost]
    public ActionResult<IEnumerable<string>> Post([FromBody] string message)
    {
        if (string.IsNullOrWhiteSpace(message)) return BadRequest("message is empty");
        _messages.Add(message);
        return Ok(_messages);
    }
}
