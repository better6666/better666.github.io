import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sparkles } from "lucide-react";
import { SiGoogle } from "react-icons/si";
import { useState } from "react";
import heroImage from "@assets/generated_images/AI_chat_hero_background_a0b376d9.png";

interface HeroProps {
  onGetStarted?: () => void;
}

export function Hero({ onGetStarted }: HeroProps) {
  const [email, setEmail] = useState("");

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Email submitted:", email);
    onGetStarted?.();
  };

  const handleGoogleSignIn = () => {
    console.log("Google sign-in clicked");
    onGetStarted?.();
  };

  return (
    <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-primary/10 via-transparent to-transparent" />
      
      <div className="absolute right-0 top-0 w-1/2 h-full hidden lg:block">
        <div className="relative w-full h-full">
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
          <img 
            src={heroImage} 
            alt="AI Visualization" 
            className="w-full h-full object-cover opacity-60"
          />
        </div>
      </div>

      <div className="container relative z-20 px-4 py-16 mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full bg-primary/10 border border-primary/20">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Impossible? Possible.</span>
          </div>

          <h1 className="text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            The AI for{" "}
            <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
              problem solvers
            </span>
          </h1>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl">
            Claude is a next generation AI assistant built by Anthropic and trained to be safe, 
            accurate, and secure to help you do your best work.
          </p>

          <div className="flex flex-col gap-4 max-w-md">
            <Button 
              size="lg" 
              className="w-full gap-2" 
              onClick={handleGoogleSignIn}
              data-testid="button-google-signin"
            >
              <SiGoogle className="w-5 h-5" />
              Continue with Google
            </Button>
            
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-background px-2 text-muted-foreground">or</span>
              </div>
            </div>

            <form onSubmit={handleEmailSubmit} className="flex flex-col gap-2">
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11"
                data-testid="input-email"
              />
              <Button type="submit" size="lg" variant="outline" data-testid="button-email-continue">
                Continue with email
              </Button>
            </form>

            <p className="text-xs text-muted-foreground text-center">
              By continuing, you acknowledge Anthropic's Privacy Policy and agree to get occasional 
              product update and promotional emails.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
