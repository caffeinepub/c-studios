import { useState } from "react";
import { useGetAllProjects } from "../hooks/useQueries";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Loader2, Play } from "lucide-react";
import type { Project } from "../backend";

const categories = ["All", "Animation", "Intros", "Tools", "BGM"];

const placeholderProjects: Project[] = [
  {
    id: "1",
    title: "Cinematic 3D Showcase",
    description:
      "A stunning display of high-impact 3D animation work featuring explosive visuals, dramatic lighting, and precision-crafted motion. Experience the signature C STUDIOS style.",
    thumbnailUrl: "https://img.youtube.com/vi/52Hun9Fu52M/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/embed/52Hun9Fu52M",
    category: "Animation",
    timestamp: BigInt(Date.now()),
  },
  {
    id: "2",
    title: "Epic 3D Animation Showcase",
    description:
      "High-energy 3D animation featuring dynamic camera work, explosive effects, and cinematic storytelling. Another signature piece from C STUDIOS.",
    thumbnailUrl: "https://img.youtube.com/vi/o_FRBz0VTQU/maxresdefault.jpg",
    videoUrl: "https://www.youtube.com/embed/o_FRBz0VTQU",
    category: "Animation",
    timestamp: BigInt(Date.now()),
  },
  {
    id: "3",
    title: "Blender Fast Rig Add-on",
    description:
      "Custom Blender tool for rapid character rigging. Reduces setup time by 70% while maintaining full control over bone hierarchy and constraints.",
    thumbnailUrl: "https://via.placeholder.com/600x400/0a0a0a/00ff9d?text=Fast+Rig+Tool",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    category: "Tools",
    timestamp: BigInt(Date.now()),
  },
  {
    id: "4",
    title: "Cinematic BGM Package",
    description:
      "Collection of emotionally-driven orchestral scores synchronized with visual storytelling. Includes stems for flexible mixing.",
    thumbnailUrl: "https://via.placeholder.com/600x400/0a0a0a/ffaa00?text=BGM+Package",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    category: "BGM",
    timestamp: BigInt(Date.now()),
  },
  {
    id: "5",
    title: "Product Visualization",
    description:
      "High-end 3D product renders with photorealistic materials and lighting. Perfect for e-commerce and marketing campaigns.",
    thumbnailUrl: "https://via.placeholder.com/600x400/0a0a0a/00d4ff?text=Product+Viz",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    category: "Animation",
    timestamp: BigInt(Date.now()),
  },
  {
    id: "6",
    title: "Mass Intro Concept",
    description:
      "Large-scale intro sequence featuring crowd dynamics and particle systems. Designed for stadium events and live broadcasts.",
    thumbnailUrl: "https://via.placeholder.com/600x400/0a0a0a/ff00dc?text=Mass+Intro",
    videoUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    category: "Intros",
    timestamp: BigInt(Date.now()),
  },
];

export default function PortfolioSection() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { data: backendProjects, isLoading } = useGetAllProjects();

  const projects =
    backendProjects && backendProjects.length > 0
      ? backendProjects
      : placeholderProjects;

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="portfolio"
      className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-card/30"
    >
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12 space-y-4">
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-display font-bold text-gradient-cyan-magenta">
            Portfolio
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            MY Animation Videos
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              onClick={() => setSelectedCategory(category)}
              className={`font-display ${
                selectedCategory === category
                  ? "shadow-glow"
                  : "hover:border-primary"
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {isLoading ? (
          <div className="flex justify-center items-center py-20">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <Card
                key={project.id}
                className="group cursor-pointer hover:border-primary transition-all duration-300 hover:shadow-glow overflow-hidden animate-fade-in-up bg-card/50 backdrop-blur-sm"
                style={{ animationDelay: `${index * 100}ms` }}
                onClick={() => setSelectedProject(project)}
              >
                <div className="relative aspect-video overflow-hidden bg-muted">
                  <img
                    src={project.thumbnailUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <Play className="h-16 w-16 text-primary" />
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between gap-2">
                    <CardTitle className="text-xl font-display">
                      {project.title}
                    </CardTitle>
                    <Badge variant="secondary" className="shrink-0">
                      {project.category}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="line-clamp-2">
                    {project.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {filteredProjects.length === 0 && !isLoading && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">
              No projects found in this category.
            </p>
          </div>
        )}

        <Dialog
          open={!!selectedProject}
          onOpenChange={() => setSelectedProject(null)}
        >
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-2">
                  <DialogTitle className="text-2xl font-display">
                    {selectedProject?.title}
                  </DialogTitle>
                  <Badge variant="secondary" className="w-fit">
                    {selectedProject?.category}
                  </Badge>
                </div>
              </div>
              <DialogDescription className="text-base pt-4">
                {selectedProject?.description}
              </DialogDescription>
            </DialogHeader>
            <div className="aspect-video rounded-lg overflow-hidden bg-muted mt-4">
              {selectedProject?.videoUrl && (
                <iframe
                  src={selectedProject.videoUrl}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={selectedProject.title}
                />
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
}
