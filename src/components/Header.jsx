import { useState, useEffect, useRef } from "react";
import { Button } from "../components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link } from "react-router-dom";

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [deptOpen, setDeptOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDeptOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="w-full">
      {/* Top Bar */}
      <div className="bg-sky-900 text-white py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center text-sm">
          <div className="flex items-center space-x-4">
            <span>DTE CODE - 6004</span>
            <span>PUNE University CODE - CEGP014980</span>
          </div>
          <div className="flex items-center space-x-2">
            <span>Language:</span>
            <select className="bg-transparent border border-white/20 rounded px-2 py-1 text-xs text-white">
              <option value="en">English</option>
              <option value="mr">मराठी</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <img
                src="https://gcoeara.ac.in/images/govt-college-logo.png"
                alt="GCOE Logo"
                className="h-10 w-10 sm:h-16 sm:w-16"
              />
              <div>
                <h1 className="text-xl font-bold text-primary">
                  GOVERNMENT COLLEGE OF ENGINEERING & RESEARCH
                </h1>
                <p className="text-sm text-muted-foreground">
                  AVASARI KHURD, Taluka - Ambegaon, District - Pune, 412405
                </p>
                <p className="text-xs text-accent font-medium">
                  Automobile Engg. & Mechanical Engg. Programmes are accredited
                  by NBA upto 2027-28
                </p>
              </div>
            </div>
            <img
              src="https://gcoeara.ac.in/images/govt-logo.png"
              alt="Government Logo"
              className="h-10 w-10 sm:h-16 sm:w-16"
            />
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-sky-800 text-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-6 py-3 relative">
              <Link to="/" className="hover:text-orange-400 transition-colors">
                Home
              </Link>
              <Link
                to="/about"
                className="hover:text-orange-400 transition-colors"
              >
                About Us
              </Link>

              {/* Departments Dropdown (click toggle) */}
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDeptOpen(!deptOpen)}
                  className="flex items-center space-x-1 hover:text-orange-400 transition-colors"
                >
                  <span>Departments</span>
                  <ChevronDown className="h-4 w-4" />
                </button>

                {deptOpen && (
                  <div className="absolute left-0 mt-2 w-56 bg-white text-black rounded-lg shadow-lg py-2 z-50">
                    <Link
                      to="/departments/automobile"
                      className="block px-4 py-2 hover:bg-sky-100"
                      onClick={() => setDeptOpen(false)}
                    >
                      Automobile Engineering
                    </Link>
                    <Link
                      to="/departments/civil"
                      className="block px-4 py-2 hover:bg-sky-100"
                      onClick={() => setDeptOpen(false)}
                    >
                      Civil Engineering
                    </Link>
                    <Link
                      to="/computer"
                      className="block px-4 py-2 hover:bg-sky-100"
                      onClick={() => setDeptOpen(false)}
                    >
                      Computer Engineering
                    </Link>
                    <Link
                      to="/departments/etc"
                      className="block px-4 py-2 hover:bg-sky-100"
                      onClick={() => setDeptOpen(false)}
                    >
                      Electronics & Telecommunication
                    </Link>
                    <Link
                      to="/departments/instrumentation"
                      className="block px-4 py-2 hover:bg-sky-100"
                      onClick={() => setDeptOpen(false)}
                    >
                      Instrumentation and Control
                    </Link>
                    <Link
                      to="/departments/mechanical"
                      className="block px-4 py-2 hover:bg-sky-100"
                      onClick={() => setDeptOpen(false)}
                    >
                      Mechanical Engineering
                    </Link>
                    
                    
                    
                    
                  </div>
                )}
              </div>

              <Link
                to="/facilities"
                className="hover:text-orange-400 transition-colors"
              >
                Facilities
              </Link>
              <Link
                to="/admissions"
                className="hover:text-orange-400 transition-colors"
              >
                Admissions
              </Link>
              <Link
                to="/notices"
                className="hover:text-orange-400 transition-colors"
              >
                Notices
              </Link>
              <Link
                to="/placement"
                className="hover:text-orange-400 transition-colors"
              >
                Placement Cell
              </Link>
              <Link
                to="/governance"
                className="hover:text-orange-400 transition-colors"
              >
                Governance
              </Link>
              <Link
                to="/naac"
                className="hover:text-orange-400 transition-colors"
              >
                NAAC
              </Link>
              <Link
                to="/reports"
                className="hover:text-orange-400 transition-colors"
              >
                Reports
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              onClick={() => setOpen(!open)}
              className="md:hidden text-primary-foreground"
            >
              {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>

          {/* Mobile menu */}
          {open && (
            <div className="md:hidden bg-sky-800 px-4 pb-4 space-y-2">
              <Link to="/" className="block py-2">
                Home
              </Link>
              <Link to="/about" className="block py-2">
                About Us
              </Link>

              {/* Mobile Departments Dropdown */}
              <details className="block">
                <summary className="py-2 cursor-pointer">Departments</summary>
                <div className="pl-4 space-y-1">
                  <Link to="/computer" className="block py-1">
                    Computer Engineering
                  </Link>
                  <Link to="/departments/mechanical" className="block py-1">
                    Mechanical Engineering
                  </Link>
                  <Link to="/departments/civil" className="block py-1">
                    Civil Engineering
                  </Link>
                  <Link to="/departments/etc" className="block py-1">
                    Electronics & Telecommunication
                  </Link>
                  <Link to="/departments/automobile" className="block py-1">
                    Automobile Engineering
                  </Link>
                </div>
              </details>

              <Link to="/facilities" className="block py-2">
                Facilities
              </Link>
              <Link to="/admissions" className="block py-2">
                Admissions
              </Link>
              <Link to="/notices" className="block py-2">
                Notices
              </Link>
              <Link to="/placement" className="block py-2">
                Placement Cell
              </Link>
              <Link to="/governance" className="block py-2">
                Governance
              </Link>
              <Link to="/naac" className="block py-2">
                NAAC
              </Link>
              <Link to="/reports" className="block py-2">
                Reports
              </Link>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};
