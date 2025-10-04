import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Free",
    tagline: "Try Claude",
    price: "$0",
    period: "Free for everyone",
    features: [
      "Chat with Claude on web, iOS, and Android",
      "Write, edit, and create content",
      "Analyze text and upload images",
      "Generate code and visualize data",
      "Get web search results inside chat",
    ],
    cta: "Try Claude",
    featured: false,
  },
  {
    name: "Pro",
    tagline: "For everyday productivity",
    price: "$17",
    period: "Per month with annual subscription discount ($200 billed up front). $20 if billed monthly.",
    features: [
      "Everything in Free, plus:",
      "More usage than Free*",
      "Access more Claude models",
      "Unlimited Projects to organize chats",
      "Unlock deep Research tools",
      "Use extended thinking for complex work",
      "Connect Google Workspace: email, calendar, and docs",
      "Integrations with remote MCP",
      "Includes Claude Code",
    ],
    cta: "Try Claude",
    featured: true,
  },
  {
    name: "Max",
    tagline: "5–20x more usage than Pro",
    price: "From $100",
    period: "Per month billed monthly",
    features: [
      "Everything in Pro, plus:",
      "Choose 5x or 20x more usage than Pro*",
      "Higher output limits for all tasks",
      "Early access to advanced Claude features",
      "Priority access at high traffic times",
      "Includes Claude Code",
    ],
    cta: "Try Claude",
    featured: false,
  },
];

export function Pricing() {
  return (
    <section className="py-20 px-4 bg-card/50">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Explore plans</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`p-6 flex flex-col ${
                plan.featured ? "border-2 border-primary shadow-lg" : ""
              }`}
              data-testid={`card-pricing-${plan.name.toLowerCase()}`}
            >
              <div className="mb-4">
                <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{plan.tagline}</p>
                <div className="mb-2">
                  <span className="text-4xl font-bold">{plan.price}</span>
                </div>
                <p className="text-sm text-muted-foreground">{plan.period}</p>
              </div>

              <Button
                className="w-full mb-6"
                variant={plan.featured ? "default" : "outline"}
                data-testid={`button-plan-${plan.name.toLowerCase()}`}
              >
                {plan.cta}
              </Button>

              <div className="space-y-3 flex-1">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex gap-3">
                    <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span className="text-sm">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <p className="text-xs text-center text-muted-foreground mt-8">
          Prices shown do not include applicable tax. * Usage limits apply.
        </p>
      </div>
    </section>
  );
}
