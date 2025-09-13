using System;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using Microsoft.AspNetCore.Http;

namespace BlogProject.Models
{
	public class Blog
	{
		public int BlogId { get; set; }

		[Required, StringLength(120)]
		public string Title { get; set; } = string.Empty;

		[Required]
		public string Content { get; set; } = string.Empty;

		[StringLength(250)]
		public string? ImageUrl { get; set; }   // /uploads/abc.jpg veya harici URL ya da /images/noimage.jpg.

		[StringLength(160)]
		public string? Slug { get; set; }

		public DateTime CreatedDate { get; set; } = DateTime.UtcNow;

		//  ---- Upload için (EF Core'a haritalanmaz) ----.
		[NotMapped]
		public IFormFile? ImageFile { get; set; }
	}
}
