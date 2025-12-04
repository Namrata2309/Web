// src/components/DepartmentsSection.jsx
import { CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Car, Cpu, Building, Gauge, Computer, Cog } from "lucide-react";
import { Link } from "react-router-dom";

export const DepartmentsSection = () => {
  const departments = [
    {
      icon: Car,
      name: "Automobile Engineering",
      description: "NBA accredited program focusing on automotive technology and innovation",
      color: "text-blue-600",
      link: null
    },
    {
      icon: Building,
      name: "Civil Engineering",
      description: "Infrastructure development and sustainable construction practices",
      color: "text-orange-600",
      link: null
    },
    {
      icon: Computer,
      name: "Computer Engineering",
      description: "Cutting-edge software and hardware technology education",
      color: "text-green-600",
      link: "/computer"
    },
    {
      icon: Cpu,
      name: "Electronics & Telecommunication",
      description: "Advanced electronics and communication systems",
      color: "text-purple-600",
      link: null
    },
    {
      icon: Gauge,
      name: "Instrumentation & Control",
      description: "Precision measurement and automated control systems",
      color: "text-red-600",
      link: null
    },
    {
      icon: Cog,
      name: "Mechanical Engineering",
      description: "NBA accredited program in mechanical systems and manufacturing",
      color: "text-indigo-600",
      link: null
    }
  ];

  return (
    <section className="py-16 bg-slate-50 relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -left-16 -top-10 w-60 h-60 rounded-full bg-gradient-to-br from-sky-100/50 to-transparent blur-3xl"></div>
        <div className="absolute -right-24 -bottom-8 w-72 h-72 rounded-full bg-gradient-to-br from-amber-100/40 to-transparent blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12 fade-in-up">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
            Our{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-sky-800 to-sky-500">
              Departments
            </span>
          </h2>

          <p className="text-slate-600 max-w-3xl mx-auto text-base leading-relaxed">
            Six engineering departments offering comprehensive technical education with industry-relevant curriculum,
            modern labs, and NBA accredited programs.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {departments.map((dept, index) => (
            <article key={index} className="fade-in-up">
              <div className="rounded-2xl bg-white shadow-md hover:shadow-xl transition transform hover:-translate-y-2 h-full group">
                <CardContent className="p-8 h-full flex flex-col">
                  <div className="flex items-start mb-6">
                    <div className="w-20 h-20 rounded-lg bg-gradient-to-br from-sky-50 to-amber-50 flex items-center justify-center mr-5 transition-transform duration-300 group-hover:scale-105">
                      <dept.icon className={`h-8 w-8 ${dept.color}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-2xl font-semibold text-slate-900 mb-2 group-hover:text-sky-700 transition-colors">
                        {dept.name}
                      </h3>
                      <p className="text-base text-slate-600">{dept.description}</p>
                    </div>
                  </div>

                  <div className="mt-auto">
                    {dept.link ? (
                      <Link
                        to={dept.link}
                        className="w-full inline-block text-center border border-slate-200 text-sky-700 hover:bg-sky-700 hover:text-white transition-all duration-200 px-6 py-3 rounded-md"
                      >
                        Learn More
                      </Link>
                    ) : (
                      <Button
                        variant="outline"
                        size="md"
                        className="w-full border border-slate-200 text-sky-700 hover:bg-sky-700 hover:text-white transition-all duration-200 px-6 py-3"
                      >
                        Learn More
                      </Button>
                    )}
                  </div>
                </CardContent>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
