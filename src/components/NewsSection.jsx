import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { CalendarDays, ExternalLink } from "lucide-react";

export const NewsSection = () => {
  const news = [
    {
      title: "National Conference on AI & Data Science for Rural Development 2025",
      date: "September 16-17, 2025",
      type: "Conference",
      isNew: true,
      excerpt: "Join us for a two-day national conference focusing on artificial intelligence and data science applications for rural development."
    },
    {
      title: "Dr. Milind Bongulwar Receives Gunvant Adhyapak Award 2024-25",
      date: "September 2025",
      type: "Achievement",
      isNew: true,
      excerpt: "Faculty member honored with the prestigious Gunvant Adhyapak Award for excellence in teaching and research."
    },
    {
      title: "Second National Conference on Energy and Environment for Sustainable Development",
      date: "August 20-21, 2024",
      type: "Conference",
      isNew: false,
      excerpt: "AICTE sponsored conference focusing on sustainable energy and environmental solutions."
    },
    {
      title: "Kavyatri Shanta Shelke Auditorium Inauguration",
      date: "August 2024",
      type: "Infrastructure",
      isNew: false,
      excerpt: "New state-of-the-art auditorium inaugurated within the college premises, enhancing student activities and cultural programs."
    }
  ];

  return (
    <section className="py-20 bg-slate-50 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 w-96 h-96 bg-sky-200 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-orange-200 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 fade-in-up">
          <div className="mb-6 lg:mb-0">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-orange-50 text-orange-600 font-medium text-sm mb-3">📢 Latest Updates</div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-3">
              News & <span className="gradient-text">Events</span>
            </h2>
            <p className="text-slate-600 text-lg max-w-2xl">
              Stay updated with the latest happenings, achievements, and events at GCOE Avasari Khurd
            </p>
          </div>
          <Button variant="outline" className="border-sky-700 text-sky-700 hover:bg-sky-700 hover:text-white transition-all duration-300 hover:scale-105">
            View All News
            <ExternalLink className="ml-2 h-4 w-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {news.map((item, index) => (
            <div key={index} className={`fade-in-up`}> 
              <div className="group cursor-pointer h-full hover:scale-105 bg-white rounded-lg shadow-sm overflow-hidden">
                <CardHeader className="p-4">
                  <div className="flex justify-between items-start mb-3">
                    <Badge 
                      variant={item.type === "Achievement" ? "default" : "secondary"}
                      className="font-medium"
                    >
                      {item.type}
                    </Badge>
                    {item.isNew && (
                      <Badge className="bg-gradient-to-r from-orange-400 to-orange-300 text-white animate-pulse">
                        NEW
                      </Badge>
                    )}
                  </div>
                  <CardTitle className="text-xl leading-tight text-slate-900 group-hover:text-sky-700 transition-colors duration-300">
                    {item.title}
                  </CardTitle>
                  <div className="flex items-center text-sm text-slate-500 mt-2">
                    <CalendarDays className="h-4 w-4 mr-2" />
                    {item.date}
                  </div>
                </CardHeader>
                <CardContent className="p-4 pt-0">
                  <p className="text-slate-600 mb-4 leading-relaxed text-sm">{item.excerpt}</p>
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="p-0 h-auto text-sky-700 hover:text-sky-600 group-hover:translate-x-2 transition-all duration-300"
                  >
                    Read More →
                  </Button>
                </CardContent>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};