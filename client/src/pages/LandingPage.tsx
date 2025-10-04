import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Pricing } from "@/components/Pricing";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";

export default function LandingPage() {
  const [, setLocation] = useLocation();

  const handleGetStarted = () => {
    setLocation("/chat");
  };

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur-sm">
        <div className="container mx-auto max-w-7xl px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              Claude
            </h1>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              onClick={handleGetStarted}
              data-testid="button-nav-chat"
            >
              Open Chat
            </Button>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main>
        <Hero onGetStarted={handleGetStarted} />
        <Features />
        <Pricing />
      </main>

      <footer className="border-t py-8">
        <div className="container mx-auto max-w-7xl px-4">
          <p className="text-sm text-center text-muted-foreground">
            © 2024 Anthropic. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
