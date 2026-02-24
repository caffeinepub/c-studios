import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Film, Video, Zap, Music } from "lucide-react";

const services = [
  {
    icon: Film,
    title: "3D Animation",
    description:
      "High-quality 3D animations crafted with precision in Blender. From character animations to complex scene compositions, bringing ideas to life with stunning visual fidelity.",
  },
  {
    icon: Video,
    title: "Cinematic Intros & Title Sequences",
    description:
      "Explosive race-style title animations and dramatic intro sequences that captivate audiences from the first frame. Designed for maximum impact and memorability.",
  },
  {
    icon: Zap,
    title: "Custom Blender Tools",
    description:
      "Modular Blender add-on development to streamline workflows and boost production efficiency. Performance-optimized tools that work even on limited hardware.",
  },
  {
    icon: Music,
    title: "BGM & Mass Intro Concepts",
    description:
      "Emotionally driven background scores synchronized with powerful visuals. Mass intro concepts that combine music, motion, and storytelling into unforgettable experiences.",
  },
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-gradient-cyan-magenta">
            Services
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Specializing in cinematic visuals, motion graphics, and custom tool
            development
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={service.title}
                className="group hover:border-primary transition-all duration-300 hover:shadow-glow animate-fade-in-up bg-card/50 backdrop-blur-sm"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-2xl font-display">
                      {service.title}
                    </CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
