import { Card } from "@/components/ui/card";
import { Sparkles, Brain, Users } from "lucide-react";

const features = [
  {
    icon: Sparkles,
    title: "Create with Claude",
    description: "Draft and iterate on websites, graphics, documents, and code alongside your chat with Artifacts.",
  },
  {
    icon: Brain,
    title: "Bring your knowledge",
    description: "Upload documents and let Claude help you analyze, summarize, and extract insights from your data.",
  },
  {
    icon: Users,
    title: "Share and collaborate with your team",
    description: "Work together with your team to solve problems faster with Claude's powerful AI capabilities.",
  },
];

export function Features() {
  return (
    <section className="py-20 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Meet Claude</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Claude is a next generation AI assistant built by Anthropic and trained to be safe, 
            accurate, and secure to help you do your best work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card key={index} className="p-6" data-testid={`card-feature-${index}`}>
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
