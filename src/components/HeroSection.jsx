import { useState } from "react";
import { Button } from "../components/ui/button";
// import { Card } from "@/components/ui/card";
import { ChevronLeft, ChevronRight } from "lucide-react";
import aud2 from "../assets/auditorium2.jpg";
import dd from "../assets/DD Robocon.jpeg";
import fdp from "../assets/FDP_2024_3.jpg";
import aud3 from"../assets/auditorium3.jpg";
export const HeroSection = () => {
  const slides = [
    aud3,
    aud2,
    dd,
    fdp,
  ];
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length);
  const next = () => setIndex((i) => (i + 1) % slides.length);

  return (
    <>
    <section
      className="relative overflow-hidden"
      style={{ background: 'linear-gradient(135deg,#0b3b82,#1b5fbf,#2a6fd6)' }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-200/20 rounded-full blur-3xl float-animation"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-sky-400/20 rounded-full blur-3xl float-animation" style={{ animationDelay: '3s' }}></div>
      </div>

  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 fade-in-up">
            <div className="space-y-3">
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-50 text-orange-600 font-medium text-sm backdrop-blur-sm">
                ✨ Excellence in Technical Education Since 2009
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight text-white">
                Educational Institution for
                <span className="gradient-text block mt-2 text-white">Technological Excellence</span>
              </h1>
            </div>
            <p className="text-lg text-white/90 leading-relaxed max-w-2xl">
              Government College of Engineering & Research, Avasari Khurd - Spreading technical education
              in rural Maharashtra with world-class facilities and NBA accredited programs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="relative z-10 inline-flex items-center justify-center bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-lg shadow-lg transition-all duration-300 group">
                <span className="relative z-10">Admissions Open 2025</span>
                <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg"></div>
              </Button>
              <a href="#campus-tour" className="inline-block">
                <Button size="lg" variant="outline" className="px-7 py-4 rounded-lg border border-white/30 text-white bg-white/5 hover:bg-white/10 transition-all duration-300">
                  Virtual Campus Tour
                </Button>
              </a>
            </div>
          </div>

          <div className="relative fade-in-up stagger-2">
            <div className="rounded-xl overflow-hidden group shadow-2xl bg-white/5">
              <div className="relative">
                <img
                  src={slides[index]}
                  alt="GCOE Campus - Kavyitri Shanta Shelke Auditorium"
                  className="w-full h-64 md:h-96 object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-orange-200/20"></div>

                {/* Floating info card - show only for the original external auditorium3.jpg (index 0) */}
                {index === 0 && (
                  <div className="absolute bottom-6 left-6 right-6">
                    <div className=" backdrop-blur-sm p-6 rounded-md transform transition-all duration-300 group-hover:scale-105">
                      <h3 className="text-white font-semibold text-lg mb-1">Kavyitri Shanta Shelke Auditorium</h3>
                      <p className="text-white/80 text-sm">State-of-the-art facility for academic and cultural events</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Enhanced navigation buttons */}
            <Button
              variant="ghost"
              size="icon"
              onClick={prev}
              className="absolute left-6 top-1/2 -translate-y-1/2 bg-white/15 text-white rounded-full p-3 hover:bg-white/25 hover:scale-110 transition-all duration-300 shadow-lg"
              aria-label="Previous slide"
            >
              <ChevronLeft className="h-6 w-6" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={next}
              className="absolute right-6 top-1/2 -translate-y-1/2 bg-white/15 text-white rounded-full p-3 hover:bg-white/25 hover:scale-110 transition-all duration-300 shadow-lg"
              aria-label="Next slide"
            >
              <ChevronRight className="h-6 w-6" />
            </Button>

            {/* Thumbnails removed as requested */}

            {/* Decorative elements */}
            <div className="absolute -top-4 -right-4 w-20 h-20 bg-orange-200/20 rounded-full blur-xl"></div>
            <div className="absolute -bottom-4 -left-4 w-28 h-28 bg-sky-400/20 rounded-full blur-xl"></div>
          </div>
        </div>
      </div>
    </section>
    
    {/* Dignitaries Section - updated to match hero/page width & style */}
    <section className="bg-slate-50/80 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-semibold text-slate-900 mb-6">Dignitaries</h2>

        <div className="bg-white/60 dark:bg-[rgba(255,255,255,0.04)] rounded-xl p-4 shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 items-start">
            {/* Devendra Fadanvis */}
            <div className="flex flex-col items-center text-center p-3 bg-white/80 dark:bg-white/5 rounded-lg">
              <img src="https://www.gcoeara.ac.in/images/mainpage/devendra%20fadanvis.png" alt="Devendra Fadanvis" className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-full mb-3 border-2 border-white/30 shadow-sm" />
              <h3 className="font-semibold text-sm text-slate-900">Shri. Devendra Fadanvis</h3>
              <p className="text-slate-700 text-xs sm:text-sm">Honorable Chief Minister<br/>Maharashtra</p>
            </div>

            {/* Eknath Shinde */}
            <div className="flex flex-col items-center text-center p-3 bg-white/80 dark:bg-white/5 rounded-lg">
              <img src="https://www.gcoeara.ac.in/images/mainpage/eknath%20shinde.png" alt="Eknath Shinde" className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-full mb-3 border-2 border-white/30 shadow-sm" />
              <h3 className="font-semibold text-sm text-slate-900">Shri. Eknath Shinde</h3>
              <p className="text-slate-700 text-xs sm:text-sm">Honorable Deputy Chief Minister<br/>Maharashtra</p>
            </div>

             {/* Ajit Pawar */}
            <div className="flex flex-col items-center text-center p-3 bg-white/80 dark:bg-white/5 rounded-lg">
              <img src="https://www.gcoeara.ac.in/images/mainpage/ajit%20pawar.png" alt="Ajit Pawar" className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-full mb-3 border-2 border-white/30 shadow-sm" />
              <h3 className="font-semibold text-sm text-slate-900">Shri. Ajit Pawar</h3>
              <p className="text-slate-700 text-xs sm:text-sm">Honorable Deputy Chief Minister<br/>Maharashtra</p>
            </div>

           {/* Chandrakant Patil */}
            <div className="flex flex-col items-center text-center p-3 bg-white/80 dark:bg-white/5 rounded-lg">
              <img src="https://www.gcoeara.ac.in/images/mainpage/chandrakant%20patil.png" alt="Chandrakant Patil" className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-full mb-3 border-2 border-white/30 shadow-sm" />
              <h3 className="font-semibold text-sm text-slate-900">Shri. Chandrakant Patil</h3>
              <p className="text-slate-700 text-xs sm:text-sm">Honorable Minister,<br/>Higher & Technical Education, Maharashtra</p>
            </div>

            {/* B Venugopal Reddy */}
            <div className="flex flex-col items-center text-center p-3 bg-white/80 dark:bg-white/5 rounded-lg">
              <img src="https://www.gcoeara.ac.in/images/mainpage/Dr.%20venuGopal%20Reddy.png" alt="B Venugopal Reddy" className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-full mb-3 border-2 border-white/30 shadow-sm" />
              <h3 className="font-semibold text-sm text-slate-900">Shri. B Venugopal Reddy, IAS</h3>
              <p className="text-slate-700 text-xs sm:text-sm">Principal Secretary<br/>Higher & Technical Education, Maharashtra</p>
            </div>


             {/* Dr Vinod Mohitkar */}
            <div className="flex flex-col items-center text-center p-3 bg-white/80 dark:bg-white/5 rounded-lg">
              <img src="https://www.gcoeara.ac.in/images/mainpage/Dr%20vinod%20mohitkar.png" alt="Dr. Vinod Mohitkar" className="w-20 h-20 sm:w-24 sm:h-24 object-cover rounded-full mb-3 border-2 border-white/30 shadow-sm" />
              <h3 className="font-semibold text-sm text-slate-900">Dr. Vinod Mohitkar</h3>
              <p className="text-slate-700 text-xs sm:text-sm">Director, Technical Education,<br/>Maharashtra</p>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
};