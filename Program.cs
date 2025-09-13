using BlogProject.Data;
using Microsoft.EntityFrameworkCore;
using Microsoft.AspNetCore.Authentication.Cookies;

var builder = WebApplication.CreateBuilder(args);

// MVC hizmetlerini uygulamaya ekliyorum.
builder.Services.AddControllersWithViews();

// EF Core veri erişimi için DbContext/SQL Server yapılandırmasını yapıyorum.
builder.Services.AddDbContext<AppDbContext>(options =>
	options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Kimlik doğrulamada cookie tabanlı şemayı yapılandırıyorum.
builder.Services.AddAuthentication(CookieAuthenticationDefaults.AuthenticationScheme)
	.AddCookie(o =>
	{
		o.LoginPath = "/Account/Login";
		o.LogoutPath = "/Account/Logout";
		o.AccessDeniedPath = "/Error/403";        // Yetkisiz istekleri özel 403 sayfasına yönlendiriyorum.
		o.ReturnUrlParameter = "returnUrl";
		o.ExpireTimeSpan = TimeSpan.FromDays(7);
		o.SlidingExpiration = true;
	});
builder.Services.AddAuthorization();

var app = builder.Build();

// Uygulama geneli hataları yakalayıp kullanıcı dostu hata sayfasına yönlendiriyorum.
if (!app.Environment.IsDevelopment())
{
	app.UseExceptionHandler("/Error/500");  //  500.
	app.UseHsts();
}

app.UseHttpsRedirection();
app.UseStaticFiles();

app.UseRouting();

app.UseAuthentication();  
app.UseAuthorization();

// Yetkisiz istekleri özel 403 sayfasına yönlendiriyorum.
app.UseStatusCodePagesWithReExecute("/Error/{0}");

// Anlaşılır ve kararlı URL’ler için yönlendirmeyi tanımlıyorum.

// SEO dostu slug üretimini ve doğrulamasını yönetiyorum.
app.MapControllerRoute(
	name: "blog_detail_slug",
	pattern: "blog/{slug}-{id:int}",
	defaults: new { controller = "Blog", action = "Detail" });

//  Varsayılan: kök URL → Account/Login.
app.MapControllerRoute(
	name: "default",
	pattern: "{controller=Account}/{action=Login}/{id?}");

app.Run();
