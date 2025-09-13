using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Authorization;

namespace BlogProject.Controllers
{
	public class ErrorController : Controller
	{
		// Yetkisiz istekleri özel 403 sayfasına yönlendiriyorum.
		[AllowAnonymous]
		[Route("Error/{code:int}")]
		public IActionResult Status(int code)
		{
			Response.StatusCode = code;
			return View(code.ToString()); // 404.cshtml varsa onu, yoksa default view'ı arar.
		}

		//  /Error/500.
		[AllowAnonymous]
		[Route("Error/500")]
		public IActionResult Error500()
		{
			Response.StatusCode = 500;
			return View("500");
		}
	}
}
