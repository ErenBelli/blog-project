using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using System.Security.Claims;

namespace BlogProject.Controllers
{
	public class AccountController : Controller
	{
		private readonly IConfiguration _config;
		public AccountController(IConfiguration config) => _config = config;

		// ReturnUrl'ü güvenli hale getirelim.
		private string? NormalizeReturnUrl(string? returnUrl)
		{
			if (string.IsNullOrWhiteSpace(returnUrl)) return null;

			// Login veya kök -> loop'u kır.
			var loginUrl = Url.Action("Login", "Account");
			if (returnUrl == "/" || string.Equals(returnUrl, loginUrl, StringComparison.OrdinalIgnoreCase))
				return null;

			return Url.IsLocalUrl(returnUrl) ? returnUrl : null;
		}

		[AllowAnonymous]
		[HttpGet]
		public IActionResult Login(string? returnUrl = null)
		{
			if (User.Identity?.IsAuthenticated == true)
				return RedirectToAction("Index", "Blog");

			ViewData["ReturnUrl"] = NormalizeReturnUrl(returnUrl);
			return View();
		}

		[AllowAnonymous]
		[HttpPost]
		[ValidateAntiForgeryToken]
		public async Task<IActionResult> Login(string username, string password, string? returnUrl = null)
		{
			var ownerUser = _config["Owner:Username"];
			var ownerPass = _config["Owner:Password"];

			if (string.Equals(username, ownerUser, StringComparison.Ordinal) &&
				string.Equals(password, ownerPass, StringComparison.Ordinal))
			{
				var claims = new List<Claim>
				{
					new Claim(ClaimTypes.Name, username),
					new Claim("IsOwner","true")
				};
				var identity = new ClaimsIdentity(claims, CookieAuthenticationDefaults.AuthenticationScheme);
				var principal = new ClaimsPrincipal(identity);
				await HttpContext.SignInAsync(CookieAuthenticationDefaults.AuthenticationScheme, principal);

				var dest = NormalizeReturnUrl(returnUrl);
				return Redirect(dest ?? Url.Action("Index", "Blog")!);
			}

			ModelState.AddModelError("", "Invalid credentials.");
			ViewData["ReturnUrl"] = NormalizeReturnUrl(returnUrl);
			return View();
		}

		[HttpPost]
		[ValidateAntiForgeryToken]
		public async Task<IActionResult> Logout()
		{
			await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
			return RedirectToAction("Login");
		}

		[AllowAnonymous]
		public IActionResult AccessDenied()
		{
			// Yetkisiz istekleri özel 403 sayfasına yönlendiriyorum.
			return Content("Access denied.");
		}
	}
}
