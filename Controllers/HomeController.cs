using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace BlogProject.Controllers
{
	public class HomeController : Controller
	{
		// /home, /home/index veya /home/anything -> /Blog/Index (301).
		[AllowAnonymous]
		[HttpGet("/home")]
		[HttpGet("/home/index")]
		[HttpGet("/home/{*path}")]
		public IActionResult RedirectToBlog()
			=> RedirectToActionPermanent("Index", "Blog");
	}
}
