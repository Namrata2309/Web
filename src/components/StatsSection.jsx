import { Card } from "../components/ui/card";
import { GraduationCap, Users, BookOpen, Award } from "lucide-react";

export const StatsSection = () => {
  const stats = [
    {
      icon: GraduationCap,
      value: "6",
      label: "Engineering Departments",
      description: "Comprehensive technical education",
      emoji: "🎓"
    },
    {
      icon: Users,
      value: "2000+",
      label: "Students",
      description: "Active learners",
      emoji: "👨‍🎓"
    },
    {
      icon: BookOpen,
      value: "50",
      label: "Acres Campus",
      description: "Pollution-free environment",
      emoji: "🌿"
    },
    {
      icon: Award,
      value: "NAAC B",
      label: "Grade Accredited",
      description: "Quality assurance until 2029-30",
      emoji: "🏆"
    }
  ];

  return (
  <section className="py-20 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-64 h-64 bg-sky-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-orange-200 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-12 fade-in-up">
          {/* <div className="inline-flex items-center px-3 py-1 rounded-full bg-sky-50 text-sky-700 font-medium text-sm mb-3">
            📊 Our Achievements
          </div> */}
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Excellence in <span className="gradient-text">Numbers</span>
          </h2>
          <p className="text-slate-600 max-w-3xl mx-auto text-base leading-relaxed">
            Our commitment to quality education and research is reflected in our achievements, 
            accreditations, and the success of our students and faculty.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className={`fade-in-up`}> 
              <div className="text-center group hover:scale-105 transition-all duration-300 bg-white rounded-lg shadow-sm overflow-hidden">
                <div className="p-4">
                  <div className="mx-auto w-16 h-16 bg-gradient-to-br from-sky-50 to-orange-50 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <stat.icon className="h-8 w-8 text-sky-700 group-hover:scale-110 transition-transform duration-300" />
                  </div>
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {stat.emoji}
                  </div>
                  <h3 className="text-3xl font-bold text-slate-900 mb-2 group-hover:text-orange-400 transition-colors duration-300">
                    {stat.value}
                  </h3>
                  <p className="font-bold text-slate-700 mb-2 text-base">{stat.label}</p>
                  <p className="text-slate-600 leading-relaxed text-sm">{stat.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};