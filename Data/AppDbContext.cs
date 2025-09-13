using BlogProject.Models;
using Microsoft.EntityFrameworkCore;
using System;

namespace BlogProject.Data
{
	public class AppDbContext : DbContext
	{
		public AppDbContext(DbContextOptions<AppDbContext> options) : base(options) { }

		public DbSet<Blog> Blogs { get; set; }

		protected override void OnModelCreating(ModelBuilder modelBuilder)
		{
			modelBuilder.Entity<Blog>().HasData(
				new Blog
				{
					BlogId = 1,
					Title = "First Blog Post",
					Content = "This is the content of the first blog post.",
					ImageUrl = "/images/noimage.jpg",
					CreatedDate = DateTime.UtcNow
				},
				new Blog
				{
					BlogId = 2,
					Title = "Second Blog Post",
					Content = "This is the content of the second blog post.",
					ImageUrl = "/images/noimage.jpg",
					CreatedDate = DateTime.UtcNow
				},
				new Blog
				{
					BlogId = 3,
					Title = "Third Blog Post",
					Content = "This is the content of the third blog post.",
					ImageUrl = "/images/noimage.jpg",
					CreatedDate = DateTime.UtcNow
				}
			);
		}
	}
}
