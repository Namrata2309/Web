import { Button } from "../components/ui/button";
import { Mail, Phone, MapPin, ExternalLink } from "lucide-react";
import logo1 from "../assets/usefull-logo-1.jpg";
import logo2 from "../assets/usefull-logo-2.jpg";
import logo3 from "../assets/usefull-logo-3.jpg";
import logo4 from "../assets/usefull-logo-4.jpg";
import logo5 from "../assets/usefull-logo-5.jpg";

export const Footer = () => {
  return (
  <footer className="bg-slate-50 text-slate-700">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* College Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-sky-900">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-sky-700 mt-1 flex-shrink-0" />
                <p className="text-sm">
                  Government College of Engineering & Research<br />
                  Avasari Khurd, Taluka - Ambegaon<br />
                  District - Pune, 412405<br />
                  Maharashtra, India
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-sky-700" />
                <p className="text-sm">+91-XXX-XXX-XXXX</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-sky-700" />
                <p className="text-sm">info@gcoeara.ac.in</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-sky-900">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm hover:text-sky-700 transition-colors">Admissions</a></li>
              <li><a href="#" className="text-sm hover:text-primary transition-colors">Academic Calendar</a></li>
              <li><a href="#" className="text-sm hover:text-primary transition-colors">Examination</a></li>
              <li><a href="#" className="text-sm hover:text-primary transition-colors">Library</a></li>
              <li><a href="#" className="text-sm hover:text-primary transition-colors">Placement Cell</a></li>
              <li><a href="#" className="text-sm hover:text-primary transition-colors">Alumni</a></li>
            </ul>
          </div>

          {/* Departments */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-sky-900">Departments</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-sm hover:text-primary transition-colors">Automobile Engineering</a></li>
              <li><a href="#" className="text-sm hover:text-primary transition-colors">Civil Engineering</a></li>
              <li><a href="#" className="text-sm hover:text-primary transition-colors">Computer Engineering</a></li>
              <li><a href="#" className="text-sm hover:text-primary transition-colors">Electronics & Telecomm.</a></li>
              <li><a href="#" className="text-sm hover:text-primary transition-colors">Instrumentation & Control</a></li>
              <li><a href="#" className="text-sm hover:text-primary transition-colors">Mechanical Engineering</a></li>
            </ul>
          </div>

          {/* Student Corner */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-sky-900">Student Corner</h3>
            <div className="space-y-3">
              <Button variant="outline" size="sm" className="w-full justify-start">
                <Mail className="h-4 w-4 mr-2" />
                Student Email
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <ExternalLink className="h-4 w-4 mr-2" />
                NSS Portal
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <ExternalLink className="h-4 w-4 mr-2" />
                Alumni Network
              </Button>
              <Button variant="outline" size="sm" className="w-full justify-start">
                <ExternalLink className="h-4 w-4 mr-2" />
                Grievance Portal
              </Button>
            </div>
          </div>
        </div>
        {/* Campus Video (compact visual tour) with logos on the same row */}
        <div id="campus-tour" className="mt-8 flex flex-col md:flex-row items-start gap-6">
          <div className="w-48 h-28 rounded overflow-hidden shadow-md flex-shrink-0">
            <iframe
              src="https://www.youtube.com/embed/2Y6x6r0gVhk"
              title="GCOE Avasari Campus Tour"
              width="192"
              height="108"
              frameBorder="0"
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>

          <div className="flex-1 flex flex-col md:flex-row md:items-center md:justify-between w-full gap-4">
            <div>
              <p className="text-sm text-slate-700 mb-2">Virtual Campus Tour</p>
              <a href="https://www.youtube.com/embed/2Y6x6r0gVhk" target="_blank" rel="noreferrer" className="inline-block text-sm text-sky-700 hover:underline">Open full tour</a>
            </div>

            {/* Inline logos next to the video on md+ screens, stack below on small screens */}
            <div className="w-full md:w-auto">
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-4 items-center justify-items-center">
                <img src={logo1} alt="Logo 1" className="w-auto max-h-16 sm:max-h-20 md:max-h-24 object-contain" />
                <img src={logo2} alt="Logo 2" className="w-auto max-h-16 sm:max-h-20 md:max-h-24 object-contain" />
                <img src={logo3} alt="Logo 3" className="w-auto max-h-16 sm:max-h-20 md:max-h-24 object-contain" />
                <img src={logo4} alt="Logo 4" className="w-auto max-h-16 sm:max-h-20 md:max-h-24 object-contain" />
                <img src={logo5} alt="Logo 5" className="w-auto max-h-16 sm:max-h-20 md:max-h-24 object-contain" />
              </div>
            </div>
          </div>
        </div>

  {/* Logos moved inline with the video above for a compact layout */}

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-muted-foreground">
              © 2025 Government College of Engineering & Research, Avasari Khurd. All rights reserved.
            </p>
            <div className="flex space-x-4 text-sm">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Site Map</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};