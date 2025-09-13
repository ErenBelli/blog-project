using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BlogProject.Migrations
{
    // Amaç: / <inheritdoc />.
    public partial class AddSlugToBlog : Migration
    {
        // Amaç: / <inheritdoc />.
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Slug",
                table: "Blogs",
                type: "nvarchar(160)",
                maxLength: 160,
                nullable: true);

            migrationBuilder.UpdateData(
                table: "Blogs",
                keyColumn: "BlogId",
                keyValue: 1,
                columns: new[] { "CreatedDate", "Slug" },
                values: new object[] { new DateTime(2025, 9, 11, 0, 49, 33, 251, DateTimeKind.Utc).AddTicks(9326), null });

            migrationBuilder.UpdateData(
                table: "Blogs",
                keyColumn: "BlogId",
                keyValue: 2,
                columns: new[] { "CreatedDate", "Slug" },
                values: new object[] { new DateTime(2025, 9, 11, 0, 49, 33, 251, DateTimeKind.Utc).AddTicks(9329), null });

            migrationBuilder.UpdateData(
                table: "Blogs",
                keyColumn: "BlogId",
                keyValue: 3,
                columns: new[] { "CreatedDate", "Slug" },
                values: new object[] { new DateTime(2025, 9, 11, 0, 49, 33, 251, DateTimeKind.Utc).AddTicks(9331), null });
        }

        // Amaç: / <inheritdoc />.
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Slug",
                table: "Blogs");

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

            migrationBuilder.UpdateData(
                table: "Blogs",
                keyColumn: "BlogId",
                keyValue: 3,
                column: "CreatedDate",
                value: new DateTime(2025, 9, 11, 0, 5, 20, 568, DateTimeKind.Utc).AddTicks(7269));
        }
    }
}
