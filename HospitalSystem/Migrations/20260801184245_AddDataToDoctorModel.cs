using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace HospitalSystem.Migrations
{
    /// <inheritdoc />
    public partial class AddDataToDoctorModel : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql("insert into Doctors (name, specialization, image) values ('Cecile Mattioli', 'error: undefined method `first'' for nil:NilClass', 'http://dummyimage.com/155x100.png/cc0000/ffffff');insert into Doctors (name, specialization, image) values ('Janetta Chevis', 'error: undefined method `first'' for nil:NilClass', 'http://dummyimage.com/199x100.png/cc0000/ffffff');insert into Doctors (name, specialization, image) values ('Zachary Ferie', 'error: undefined method `first'' for nil:NilClass', 'http://dummyimage.com/207x100.png/5fa2dd/ffffff');insert into Doctors (name, specialization, image) values ('Jaymie Castrillo', 'error: undefined method `first'' for nil:NilClass', 'http://dummyimage.com/217x100.png/cc0000/ffffff');insert into Doctors (name, specialization, image) values ('Laurella Gozzett', 'error: undefined method `first'' for nil:NilClass', 'http://dummyimage.com/163x100.png/dddddd/000000');");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.Sql("delete from Doctors");
        }
    }
}
