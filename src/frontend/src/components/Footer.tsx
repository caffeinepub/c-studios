import { Heart, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border py-8 px-4 sm:px-6 lg:px-8 bg-card/20">
      <div className="container mx-auto max-w-7xl">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-xl font-display font-bold text-gradient-cyan-magenta">
              C STUDIOS
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Creating cinematic experiences that leave a mark
            </p>
          </div>

          <div className="flex flex-col items-center sm:items-end gap-3">
            <a
              href="https://www.youtube.com/@CSTUDIOS27"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors group"
              aria-label="Visit C STUDIOS YouTube Channel"
            >
              <Youtube className="h-5 w-5 group-hover:scale-110 transition-transform" />
              <span>Watch on YouTube</span>
            </a>
            
            <p className="text-sm text-muted-foreground flex items-center gap-2 justify-center sm:justify-end">
              © 2026. Built with{" "}
              <Heart className="h-4 w-4 text-primary fill-primary animate-pulse" />{" "}
              using{" "}
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-secondary transition-colors underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
