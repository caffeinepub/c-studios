import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play, Youtube } from "lucide-react";

const taglines = [
  "3D Animation Artist",
  "Blender Tool Developer",
  "Cinematic Creator",
  "Motion Graphics Specialist",
];

export default function HeroSection() {
  const [currentTagline, setCurrentTagline] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTagline((prev) => (prev + 1) % taglines.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-card opacity-50" />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 20% 50%, oklch(0.70 0.30 195 / 0.15) 0%, transparent 50%), radial-gradient(circle at 80% 50%, oklch(0.78 0.32 330 / 0.15) 0%, transparent 50%)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto text-center space-y-8 animate-fade-in-up pt-16">
        <div className="space-y-4">
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-tight">
            <span className="block">This is not</span>
            <span className="block text-gradient-cyan-magenta">
              just content.
            </span>
            <span className="block">This is</span>
            <span className="block text-gradient-cyan-magenta drop-shadow-glow">
              visual impact.
            </span>
          </h1>

          <div className="h-12 sm:h-16 flex items-center justify-center">
            <p className="text-xl sm:text-2xl md:text-3xl font-display font-medium text-primary animate-fade-in">
              {taglines[currentTagline]}
            </p>
          </div>
        </div>

        <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
          I create high-impact 3D animations, mass intro sequences, and
          cinematic storytelling experiences designed to leave a lasting
          impression.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button
            size="lg"
            onClick={() => scrollToSection("portfolio")}
            className="group font-display text-base shadow-glow hover:shadow-glow-magenta transition-all duration-300"
          >
            View Portfolio
            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("contact")}
            className="font-display text-base border-2 hover:bg-primary/10"
          >
            Get in Touch
            <Play className="ml-2 h-5 w-5" />
          </Button>
          <Button
            size="lg"
            variant="outline"
            asChild
            className="font-display text-base border-2 hover:bg-primary/10 hover:border-primary"
          >
            <a
              href="https://www.youtube.com/@CSTUDIOS27"
              target="_blank"
              rel="noopener noreferrer"
            >
              Watch on YouTube
              <Youtube className="ml-2 h-5 w-5" />
            </a>
          </Button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  );
}
