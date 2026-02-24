import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Zap, Lightbulb, Award } from "lucide-react";

const highlights = [
  "3D Animation Artist and Creative Developer",
  "Specialization in cinematic visuals and motion graphics",
  "Custom Blender tool development for optimized workflows",
  "Performance-optimized production for any hardware",
  "High-quality animations tailored for digital platforms",
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-gradient-cyan-magenta">
            About
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Where technical precision meets creative energy
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <Card className="bg-card/50 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle className="text-3xl font-display flex items-center gap-3">
                <Target className="h-8 w-8 text-primary" />
                Professional Focus
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                I am a 3D Animation Artist and Creative Developer specializing
                in cinematic visuals, motion graphics, and custom Blender tool
                development.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                With a strong focus on performance-optimized workflows, I create
                high-quality animations, YouTube intro sequences, and stylized
                action visuals tailored for digital platforms.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                My work combines storytelling, technical precision, and creative
                energy to deliver engaging visual experiences that leave a
                lasting impression.
              </p>
            </CardContent>
          </Card>

          <Card className="bg-card/50 backdrop-blur-sm border-secondary/20">
            <CardHeader>
              <CardTitle className="text-3xl font-display flex items-center gap-3">
                <Award className="h-8 w-8 text-secondary" />
                Key Strengths
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {highlights.map((highlight, index) => (
                  <li
                    key={index}
                    className="flex items-start gap-3 animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <Zap className="h-6 w-6 text-primary shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{highlight}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <Card className="bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/30">
            <CardContent className="py-8">
              <div className="flex flex-col items-center gap-4">
                <Lightbulb className="h-12 w-12 text-primary" />
                <p className="text-xl sm:text-2xl font-display font-semibold max-w-3xl">
                  This is not just content. This is visual impact.
                </p>
                <p className="text-muted-foreground max-w-2xl">
                  From explosive race-style title animations to emotionally
                  driven background scores and character visuals, every project
                  is crafted with precision and passion.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
