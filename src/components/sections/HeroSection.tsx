import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Zap, BarChart3 } from "lucide-react";

export const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-hero overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,hsl(var(--border))_1px,transparent_1px),linear-gradient(to_bottom,hsl(var(--border))_1px,transparent_1px)] bg-[size:80px_80px] opacity-30" />

        {/* Floating shapes */}
        <div className="absolute top-1/4 right-[15%] w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-1/4 left-[10%] w-80 h-80 bg-accent/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
        <div
          className="absolute top-1/2 right-1/3 w-40 h-40 bg-violet/5 rounded-full blur-2xl animate-float"
          style={{ animationDelay: "4s" }}
        />
      </div>

      <div className="container-wide relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/5 border border-primary/20 rounded-full animate-fade-in">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse-soft" />
              <span className="text-sm font-medium text-primary">
                Growth Partner for Ambitious Brands
              </span>
            </div>

            {/* Headline */}
            <h1
              className="heading-display text-foreground animate-fade-in-up"
              style={{ animationDelay: "0.1s" }}
            >
              We Turn Startups Into{" "}
              <span className="text-gradient-primary">Market Leaders</span>
            </h1>

            {/* Subtext */}
            <p
              className="text-body max-w-xl animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              Strategic branding, performance marketing, and conversion
              optimization that drives measurable growth. We don't just build
              campaigns—we build revenue engines.
            </p>

            {/* CTAs */}
            <div
              className="flex flex-col sm:flex-row gap-4 animate-fade-in-up"
              style={{ animationDelay: "0.3s" }}
            >
              <Button variant="hero" size="lg">
                Book a Strategy Call
                <ArrowRight className="ml-2" />
              </Button>
              <Button variant="hero-outline" size="lg">
                View Case Studies
              </Button>
            </div>

            {/* Trust indicators */}
            <div
              className="flex items-center gap-8 pt-6 animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">150+</p>
                <p className="text-sm text-muted-foreground">Brands Scaled</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div className="text-center">
                <p className="text-2xl font-bold text-foreground">$50M+</p>
                <p className="text-sm text-muted-foreground">
                  Revenue Generated
                </p>
              </div>
              <div className="w-px h-12 bg-border hidden sm:block" />
              <div className="text-center hidden sm:block">
                <p className="text-2xl font-bold text-foreground">3.2x</p>
                <p className="text-sm text-muted-foreground">Avg. ROAS</p>
              </div>
            </div>
          </div>

          {/* Visual */}
          <div
            className="relative lg:h-[600px] animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            {/* Main visual container */}
            <div className="relative h-full flex items-center justify-center">
              {/* Abstract chart visualization */}
              <div className="relative w-full max-w-md aspect-square">
                {/* Central circle */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-48 h-48 rounded-full bg-gradient-primary opacity-10 animate-pulse-soft" />
                  <div className="absolute w-32 h-32 rounded-full bg-gradient-primary opacity-20" />
                  <div className="absolute w-20 h-20 rounded-full bg-primary flex items-center justify-center shadow-glow">
                    <TrendingUp className="w-8 h-8 text-primary-foreground" />
                  </div>
                </div>

                {/* Floating metric cards */}
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-card rounded-2xl shadow-lg p-4 border border-border/50 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
                      <BarChart3 className="w-5 h-5 text-success" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        Conversions
                      </p>
                      <p className="text-lg font-bold text-foreground">+127%</p>
                    </div>
                  </div>
                </div>

                <div
                  className="absolute bottom-12 -left-8 bg-card rounded-2xl shadow-lg p-4 border border-border/50 animate-float"
                  style={{ animationDelay: "1s" }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center">
                      <Zap className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">
                        CAC Reduced
                      </p>
                      <p className="text-lg font-bold text-foreground">-42%</p>
                    </div>
                  </div>
                </div>

                <div
                  className="absolute bottom-4 -right-4 bg-card rounded-2xl shadow-lg p-4 border border-border/50 animate-float"
                  style={{ animationDelay: "2s" }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-violet/10 flex items-center justify-center">
                      <TrendingUp className="w-5 h-5 text-violet" />
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground">Revenue</p>
                      <p className="text-lg font-bold text-foreground">
                        +$2.4M
                      </p>
                    </div>
                  </div>
                </div>

                {/* Decorative rings */}
                <svg
                  className="absolute inset-0 w-full h-full"
                  viewBox="0 0 400 400"
                >
                  <circle
                    cx="200"
                    cy="200"
                    r="150"
                    fill="none"
                    stroke="hsl(var(--primary))"
                    strokeWidth="1"
                    strokeDasharray="10 10"
                    opacity="0.2"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="120"
                    fill="none"
                    stroke="hsl(var(--accent))"
                    strokeWidth="1"
                    strokeDasharray="5 15"
                    opacity="0.3"
                  />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};
