
namespace ZenTask.API.Models
{
    public class TaskItem
    {
        public int Id { get; set; }

        public string Title { get; set; } = string.Empty;

        public string? Description { get; set; }

        public string Status { get; set; } = "To Do";

        public DateTime? DueDate { get; set; }

        // Relationship with User
        public int UserId { get; set; }

        public User? User { get; set; }
    }
}
