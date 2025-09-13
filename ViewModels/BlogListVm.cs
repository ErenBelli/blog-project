namespace BlogProject.ViewModels
{
	public class BlogListVm
	{
		public IEnumerable<BlogProject.Models.Blog> Items { get; set; } = Enumerable.Empty<BlogProject.Models.Blog>();
		public int Page { get; set; } = 1;
		public int PageSize { get; set; } = 6;
		public int TotalItems { get; set; }
		public string? Query { get; set; }

		public int TotalPages => (int)Math.Ceiling((double)TotalItems / Math.Max(1, PageSize));
	}
}
