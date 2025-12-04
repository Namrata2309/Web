import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Quote } from "lucide-react";

export const PrincipalMessage = () => {
  return (
  <section className="py-20 relative overflow-hidden" style={{ background: 'linear-gradient(135deg,#0b3b82 0%, #1b5fbf 50%, #2a6fd6 100%)' }}>
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-20 w-72 h-72 bg-accent/10 rounded-full blur-3xl float-animation"></div>
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-primary-glow/10 rounded-full blur-3xl float-animation" style={{ animationDelay: '3s' }}></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in-up">
            {/* <div className="inline-flex items-center px-4 py-2 rounded-full bg-orange-50 text-orange-600 font-medium text-sm mb-4 backdrop-blur-sm">
              💬 Leadership Message
            </div> */}
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Principal's <span className="text-orange-300">Message</span>
            </h2>
          </div>
          
          <div className="bg-white/10 p-8 md:p-12 rounded-xl backdrop-blur-md fade-in-up stagger-2">
            <div className="flex flex-col lg:flex-row items-start gap-12">
              <div className="flex-shrink-0 lg:order-2">
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-orange-200/30 to-sky-400/30 rounded-full blur-xl group-hover:blur-2xl transition-all duration-300"></div>
                  <img 
                    src="https://gcoeara.ac.in/images/nehe.jpg" 
                    alt="Principal of GCOE Avasari Khurd" 
                    className="relative w-48 h-48 rounded-full object-cover border-4 border-white/30 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
              
              <div className="flex-1 lg:order-1">
                <div className="relative mb-8">
                  <Quote className="h-12 w-12 text-accent mb-6 float-animation" />
                  <div className="space-y-6">
                    <p className="text-xl leading-relaxed text-primary-foreground/95">
                      It is indeed a pleasure to welcome you all to Government College of Engineering and Research, Avasari. 
                      Our Institute, spread over 50 acres of land, is located in nature's lap with pollution free and 
                      conducive study environment.
                    </p>
                    <p className="text-xl leading-relaxed text-primary-foreground/95">
                      We not only concentrate on imparting technical education but also focus to inculcate social and 
                      moral values in our students so as to make them responsible citizens of India. This is achieved by 
                      providing different platforms to students through which they can bring out their talents and nourish themselves.
                    </p>
                  </div>
                </div>
                
        <div className="border-t border-white/20 pt-8">
                  <div className="space-y-2 mb-6">
          <p className="text-2xl font-bold text-orange-300">Dr. Navanath S. Nehe</p>
          <p className="text-lg text-white/90 font-medium">Principal</p>
          <p className="text-white/80">Government College of Engineering & Research, Avasari Khurd</p>
                  </div>
                  
                  <Button 
                    variant="outline" 
                    className="border-white/30 text-white hover:bg-orange-300 hover:text-white transition-all duration-300"
                  >
                    Read Full Message
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};