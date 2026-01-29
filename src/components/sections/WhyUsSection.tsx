import { Shield, Eye, Handshake, Gauge } from "lucide-react";

const reasons = [
  {
    icon: Shield,
    title: "Transparent Process",
    description: "Full visibility into strategy, spending, and performance. No black boxes.",
  },
  {
    icon: Eye,
    title: "Strategic Clarity",
    description: "We explain the 'why' behind every decision. You always understand the game plan.",
  },
  {
    icon: Handshake,
    title: "Partnership Mindset",
    description: "We succeed when you succeed. Long-term growth over short-term wins.",
  },
  {
    icon: Gauge,
    title: "Speed to Results",
    description: "Quick wins while building for scale. First results within 30 days.",
  },
];

export const WhyUsSection = () => {
  return (
    <section id="about" className="section-padding bg-background">
      <div className="container-wide">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <div>
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Why Velocity
            </p>
            <h2 className="heading-section text-foreground mb-6">
              Built for Founders Who{" "}
              <span className="text-gradient-primary">Mean Business</span>
            </h2>
            <p className="text-body mb-8">
              We're not a typical agency. We're a growth partner that embeds with your team, 
              understands your business deeply, and treats your goals as our own. 
              No fluff, no vanity metrics—just results.
            </p>

            {/* Reasons grid */}
            <div className="grid sm:grid-cols-2 gap-6">
              {reasons.map((reason) => (
                <div key={reason.title} className="flex gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                    <reason.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      {reason.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {reason.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Visual */}
          <div className="relative">
            <div className="bg-card rounded-3xl p-8 border border-border/50 shadow-lg">
              {/* Quote */}
              <blockquote className="space-y-6">
                <div className="text-5xl text-primary/20 font-serif">"</div>
                <p className="text-xl text-foreground leading-relaxed -mt-6">
                  Velocity didn't just run our ads—they rebuilt how we think about growth. 
                  In 6 months, we went from struggling to scale to having a predictable 
                  revenue machine.
                </p>
                <footer className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                    JR
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">Jordan Reynolds</p>
                    <p className="text-sm text-muted-foreground">CEO, TechFlow</p>
                  </div>
                </footer>
              </blockquote>
            </div>

            {/* Decorative elements */}
            <div className="absolute -z-10 -bottom-4 -right-4 w-full h-full rounded-3xl bg-primary/5" />
            <div className="absolute -z-20 -bottom-8 -right-8 w-full h-full rounded-3xl bg-accent/5" />
          </div>
        </div>
      </div>
    </section>
  );
};
