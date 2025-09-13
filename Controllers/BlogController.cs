using System;
using System.IO;
using System.Linq;
using System.Threading.Tasks;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Hosting;
using BlogProject.Data;
using BlogProject.Models;
using BlogProject.ViewModels;

namespace BlogProject.Controllers
{
	public class BlogController : Controller
	{
		private readonly AppDbContext _context;
		private readonly IWebHostEnvironment _env;

		public BlogController(AppDbContext context, IWebHostEnvironment env)
		{
			_context = context;
			_env = env;
		}

		// ----------------------------.
		// Helpers.
		// ----------------------------.
		private static string Slugify(string? s)
		{
			if (string.IsNullOrWhiteSpace(s)) return "post";
			s = s.ToLowerInvariant()
				 .Replace("ı", "i").Replace("İ", "i")
				 .Replace("ş", "s").Replace("Ş", "s")
				 .Replace("ğ", "g").Replace("Ğ", "g")
				 .Replace("ç", "c").Replace("Ç", "c")
				 .Replace("ö", "o").Replace("Ö", "o")
				 .Replace("ü", "u").Replace("Ü", "u");
			s = Regex.Replace(s, @"[^a-z0-9\s-]", "");
			s = Regex.Replace(s, @"\s+", "-");
			s = Regex.Replace(s, "-{2,}", "-").Trim('-');
			return s.Length == 0 ? "post" : s;
		}

		private static readonly string[] AllowedExt = new[] { ".jpg", ".jpeg", ".png", ".gif", ".webp" };
		private const long MaxBytes = 2 * 1024 * 1024; // 2MB boyut sınırı.

		private async Task<string?> SaveImageAsync(IFormFile file)
		{
			if (file == null || file.Length == 0) return null;
			if (file.Length > MaxBytes)
			{
				ModelState.AddModelError(nameof(Blog.ImageFile), "Image size must be ≤ 2MB.");
				return null;
			}

			var ext = Path.GetExtension(file.FileName).ToLowerInvariant();
			if (!AllowedExt.Contains(ext))
			{
				ModelState.AddModelError(nameof(Blog.ImageFile), "Allowed types: .jpg, .jpeg, .png, .gif, .webp");
				return null;
			}

			var uploadsRoot = Path.Combine(_env.WebRootPath, "uploads");
			Directory.CreateDirectory(uploadsRoot);

			var fileName = $"{Guid.NewGuid():N}{ext}";
			var fullPath = Path.Combine(uploadsRoot, fileName);

			using (var stream = new FileStream(fullPath, FileMode.Create))
			{
				await file.CopyToAsync(stream);
			}

			return "/uploads/" + fileName; // Web yolu.
		}

		private void DeleteIfLocalUpload(string? imageUrl)
		{
			if (string.IsNullOrWhiteSpace(imageUrl)) return;
			if (!imageUrl.StartsWith("/uploads/", StringComparison.OrdinalIgnoreCase)) return;

			var fullPath = Path.Combine(_env.WebRootPath, imageUrl.TrimStart('/').Replace('/', Path.DirectorySeparatorChar));
			if (System.IO.File.Exists(fullPath))
			{
				try { System.IO.File.Delete(fullPath); } catch { }
			}
		}

		// ----------------------------.
		// Index (ANONİM).
		// ----------------------------.
		[AllowAnonymous]
		[HttpGet]
		public async Task<IActionResult> Index(int page = 1, int pageSize = 6, string? q = null)
		{
			if (page < 1) page = 1;
			if (pageSize < 1 || pageSize > 50) pageSize = 6;

			IQueryable<Blog> queryable = _context.Blogs.AsNoTracking();
			if (!string.IsNullOrWhiteSpace(q))
			{
				string term = q.Trim();
				queryable = queryable.Where(b =>
					(b.Title != null && EF.Functions.Like(b.Title, $"%{term}%")) ||
					(b.Content != null && EF.Functions.Like(b.Content, $"%{term}%")));
			}

			int total = await queryable.CountAsync();

			var items = await queryable
				.OrderByDescending(b => b.CreatedDate)
				.Skip((page - 1) * pageSize)
				.Take(pageSize)
				.ToListAsync();

			var vm = new BlogListVm
			{
				Items = items,
				Page = page,
				PageSize = pageSize,
				TotalItems = total,
				Query = q
			};

			return View(vm);
		}

		// ----------------------------.
		// SEO dostu slug üretimini ve doğrulamasını yönetiyorum.
		// ----------------------------.
		[AllowAnonymous]
		[HttpGet]
		public async Task<IActionResult> Detail(int id, string? slug)
		{
			var blog = await _context.Blogs.AsNoTracking().FirstOrDefaultAsync(b => b.BlogId == id);
			if (blog == null) return NotFound();

			var expected = blog.Slug ?? Slugify(blog.Title);
			if (!string.Equals(slug, expected, StringComparison.OrdinalIgnoreCase))
				return RedirectToActionPermanent(nameof(Detail), new { id = blog.BlogId, slug = expected });

			return View(blog);
		}

		// ----------------------------.
		// Create (ADMIN).
		// ----------------------------.
		[Authorize]
		[HttpGet]
		public IActionResult Create() => View(new Blog());

		[Authorize]
		[HttpPost]
		[ValidateAntiForgeryToken]
		public async Task<IActionResult> Create(Blog model)
		{
			// Önce upload (varsa).
			if (model.ImageFile != null)
			{
				var saved = await SaveImageAsync(model.ImageFile);
				if (saved != null) model.ImageUrl = saved;
			}

			if (!ModelState.IsValid) return View(model);

			model.CreatedDate = DateTime.UtcNow;
			if (string.IsNullOrWhiteSpace(model.ImageUrl))
				model.ImageUrl = "/images/noimage.jpg";
			model.Slug = Slugify(model.Title);

			_context.Blogs.Add(model);
			await _context.SaveChangesAsync();
			TempData["Msg"] = "Post created.";
			return RedirectToAction(nameof(Detail), new { id = model.BlogId, slug = model.Slug });
		}

		// ----------------------------.
		// Edit (ADMIN).
		// ----------------------------.
		[Authorize]
		[HttpGet]
		public async Task<IActionResult> Edit(int id)
		{
			var blog = await _context.Blogs.FindAsync(id);
			if (blog == null) return NotFound();
			return View(blog);
		}

		[Authorize]
		[HttpPost]
		[ValidateAntiForgeryToken]
		public async Task<IActionResult> Edit(int id, Blog model)
		{
			if (id != model.BlogId) return BadRequest();

			var blog = await _context.Blogs.FindAsync(id);
			if (blog == null) return NotFound();

			// Upload geldi mi?
			if (model.ImageFile != null)
			{
				var saved = await SaveImageAsync(model.ImageFile);
				if (saved != null)
				{
					// Eskisini sil.
					DeleteIfLocalUpload(blog.ImageUrl);
					blog.ImageUrl = saved;
				}
			}
			else
			{
				// URL alanını manuel değiştirdiyse onu kullan.
				if (!string.IsNullOrWhiteSpace(model.ImageUrl))
					blog.ImageUrl = model.ImageUrl;
			}

			//  Validasyon (title/content).
			blog.Title = model.Title;
			blog.Content = model.Content;
			if (string.IsNullOrWhiteSpace(blog.ImageUrl))
				blog.ImageUrl = "/images/noimage.jpg";
			blog.Slug = Slugify(model.Title);

			if (!TryValidateModel(blog)) return View(model);

			await _context.SaveChangesAsync();
			TempData["Msg"] = "Post updated.";
			return RedirectToAction(nameof(Detail), new { id = blog.BlogId, slug = blog.Slug });
		}

		// ----------------------------.
		// Delete (ADMIN).
		// ----------------------------.
		[Authorize]
		[HttpPost]
		[ValidateAntiForgeryToken]
		public async Task<IActionResult> Delete(int id)
		{
			var blog = await _context.Blogs.FindAsync(id);
			if (blog == null) return NotFound();

			DeleteIfLocalUpload(blog.ImageUrl);

			_context.Blogs.Remove(blog);
			await _context.SaveChangesAsync();
			TempData["Msg"] = "Post deleted.";
			return RedirectToAction(nameof(Index));
		}

		//  ----------------------------.
		// AJAX Search (ANONİM).
		//  ----------------------------.
		[AllowAnonymous]
		[HttpGet]
		public async Task<IActionResult> Search(string? q, int page = 1, int pageSize = 6)
		{
			if (page < 1) page = 1;
			if (pageSize < 1 || pageSize > 50) pageSize = 6;

			IQueryable<Blog> queryable = _context.Blogs.AsNoTracking();
			if (!string.IsNullOrWhiteSpace(q))
			{
				string term = q.Trim();
				queryable = queryable.Where(b =>
					(b.Title != null && EF.Functions.Like(b.Title, $"%{term}%")) ||
					(b.Content != null && EF.Functions.Like(b.Content, $"%{term}%")));
			}

			int total = await queryable.CountAsync();
			var items = await queryable
				.OrderByDescending(b => b.CreatedDate)
				.Skip((page - 1) * pageSize)
				.Take(pageSize)
				.ToListAsync();

			var vm = new BlogListVm
			{
				Items = items,
				Page = page,
				PageSize = pageSize,
				TotalItems = total,
				Query = q
			};

			return PartialView("_BlogList", vm);
		}
	}
}
