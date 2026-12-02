using System.ComponentModel.DataAnnotations;

namespace ZenTask.API.DTOs;

/// <summary>Payload for updating a task.</summary>
public sealed record UpdateTaskRequest
{
    [Required]
    [RegularExpression(@".*\S.*")]
    [MaxLength(200)]
    public required string Title { get; init; }

    [MaxLength(2000)]
    public string? Description { get; init; }

    [Required]
    [RegularExpression("^(To Do|In Progress|Completed)$")]
    public required string Status { get; init; }

    public DateTimeOffset? DueDate { get; init; }
}
