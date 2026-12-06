using System.ComponentModel.DataAnnotations;
using ZenTask.API.DTOs;

namespace ZenTask.API.Tests;

public sealed class TaskRequestValidationTests
{
    [Fact]
    public void CreateRequest_RejectsWhitespaceTitleAndUnsupportedStatus()
    {
        var request = new CreateTaskRequest
        {
            Title = "   ",
            Status = "Done"
        };

        var errors = Validate(request);

        Assert.Contains(errors, error => error.MemberNames.Contains(nameof(request.Title)));
        Assert.Contains(errors, error => error.MemberNames.Contains(nameof(request.Status)));
    }

    [Fact]
    public void UpdateRequest_RejectsWhitespaceTitleAndUnsupportedStatus()
    {
        var request = new UpdateTaskRequest
        {
            Title = "   ",
            Status = "Done"
        };

        var errors = Validate(request);

        Assert.Contains(errors, error => error.MemberNames.Contains(nameof(request.Title)));
        Assert.Contains(errors, error => error.MemberNames.Contains(nameof(request.Status)));
    }

    [Fact]
    public void CreateRequest_AcceptsValidTaskFields()
    {
        var request = new CreateTaskRequest
        {
            Title = "Write tests",
            Description = "Cover task behavior.",
            Status = "In Progress"
        };

        Assert.Empty(Validate(request));
    }

    private static List<ValidationResult> Validate(object request)
    {
        var errors = new List<ValidationResult>();
        Validator.TryValidateObject(
            request,
            new ValidationContext(request),
            errors,
            validateAllProperties: true);
        return errors;
    }
}
