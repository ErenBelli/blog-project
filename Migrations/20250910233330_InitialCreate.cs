using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

#pragma warning disable CA1814 // Amaç: Prefer jagged arrays over multidimensional.

namespace BlogProject.Migrations
{
    // Amaç: / <inheritdoc />.
    public partial class InitialCreate : Migration
    {
        // Amaç: / <inheritdoc />.
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateTable(
                name: "Blogs",
                columns: table => new
                {
                    BlogId = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    Title = table.Column<string>(type: "nvarchar(120)", maxLength: 120, nullable: false),
                    Content = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    ImageUrl = table.Column<string>(type: "nvarchar(250)", maxLength: 250, nullable: false),
                    CreatedDate = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Blogs", x => x.BlogId);
                });

            migrationBuilder.InsertData(
                table: "Blogs",
                columns: new[] { "BlogId", "Content", "CreatedDate", "ImageUrl", "Title" },
                values: new object[,]
                {
                    { 1, "This is the content of the first blog post.", new DateTime(2025, 9, 10, 23, 33, 30, 7, DateTimeKind.Utc).AddTicks(2847), "/images/noimage.jpg", "First Blog Post" },
                    { 2, "This is the content of the second blog post.", new DateTime(2025, 9, 10, 23, 33, 30, 7, DateTimeKind.Utc).AddTicks(2849), "/images/noimage.jpg", "Second Blog Post" }
                });
        }

        // Amaç: / <inheritdoc />.
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "Blogs");
        }
    }
}
