using System.Diagnostics;
using HospitalSystem.DataAccess;
using HospitalSystem.Models;
using Microsoft.AspNetCore.Mvc;

namespace HospitalSystem.Controllers
{
    public class HomeController : Controller
    {
        protected readonly ApplicationDbContext _context = new ApplicationDbContext();
        public IActionResult Index()
        {
            return View();
        }

        public IActionResult Privacy()
        {
            return View();
        }
        public IActionResult Doctors()
        {
            return View();
        }

        public IActionResult BookAppointments(int doctorId)
        {
            return View();
        }
        public IActionResult ViewAppointments()
        {
            return View();
        }

        [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
        public IActionResult Error()
        {
            return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
        }
    }
}
