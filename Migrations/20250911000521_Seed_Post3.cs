using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BlogProject.Migrations
{
    // Amaç: / <inheritdoc />.
    public partial class Seed_Post3 : Migration
    {
        // Amaç: / <inheritdoc />.
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.UpdateData(
                table: "Blogs",
                keyColumn: "BlogId",
                keyValue: 1,
                column: "CreatedDate",
                value: new DateTime(2025, 9, 11, 0, 5, 20, 568, DateTimeKind.Utc).AddTicks(7265));

            migrationBuilder.UpdateData(
                table: "Blogs",
                keyColumn: "BlogId",
                keyValue: 2,
                column: "CreatedDate",
                value: new DateTime(2025, 9, 11, 0, 5, 20, 568, DateTimeKind.Utc).AddTicks(7267));

            migrationBuilder.InsertData(
                table: "Blogs",
                columns: new[] { "BlogId", "Content", "CreatedDate", "ImageUrl", "Title" },
                values: new object[] { 3, "This is the content of the third blog post.", new DateTime(2025, 9, 11, 0, 5, 20, 568, DateTimeKind.Utc).AddTicks(7269), "/images/noimage.jpg", "Third Blog Post" });
        }

        // Amaç: / <inheritdoc />.
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DeleteData(
                table: "Blogs",
                keyColumn: "BlogId",
                keyValue: 3);

            migrationBuilder.UpdateData(
                table: "Blogs",
                keyColumn: "BlogId",
                keyValue: 1,
                column: "CreatedDate",
                value: new DateTime(2025, 9, 10, 23, 33, 30, 7, DateTimeKind.Utc).AddTicks(2847));

            migrationBuilder.UpdateData(
                table: "Blogs",
                keyColumn: "BlogId",
                keyValue: 2,
                column: "CreatedDate",
                value: new DateTime(2025, 9, 10, 23, 33, 30, 7, DateTimeKind.Utc).AddTicks(2849));
        }
    }
}
