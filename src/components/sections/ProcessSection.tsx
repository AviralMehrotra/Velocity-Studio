import { Search, Lightbulb, Cog, TrendingUp } from "lucide-react";

const steps = [
  {
    number: "01",
    icon: Search,
    title: "Research & Insights",
    description: "Deep dive into your market, competitors, and customers. We identify the gaps and opportunities that will fuel your growth strategy.",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Strategy & Planning",
    description: "Build a comprehensive growth roadmap with clear milestones, KPIs, and tactical plans tailored to your unique business goals.",
  },
  {
    number: "03",
    icon: Cog,
    title: "Execution & Optimization",
    description: "Launch campaigns, test hypotheses, and continuously optimize based on real data. Every dollar works harder.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Scale & Iterate",
    description: "Double down on what works. Scale winning channels while exploring new opportunities for sustainable growth.",
  },
];

export const ProcessSection = () => {
  return (
    <section id="process" className="section-padding bg-gradient-surface">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Our Process
          </p>
          <h2 className="heading-section text-foreground mb-6">
            From Insight to{" "}
            <span className="text-gradient-accent">Exponential Growth</span>
          </h2>
          <p className="text-body">
            A proven methodology refined across 150+ brands. 
            No guesswork—just systematic growth.
          </p>
        </div>

        {/* Process Steps */}
        <div className="relative">
          {/* Connection line - desktop */}
          <div className="hidden lg:block absolute top-24 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-primary/20 via-accent/20 to-primary/20" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="relative group"
              >
                {/* Step card */}
                <div className="bg-card rounded-2xl p-8 border border-border/50 h-full transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                  {/* Number badge */}
                  <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-primary flex items-center justify-center shadow-glow">
                      <step.icon className="w-8 h-8 text-primary-foreground" />
                    </div>
                    <span className="absolute -top-2 -right-2 w-8 h-8 bg-accent text-accent-foreground text-sm font-bold rounded-full flex items-center justify-center">
                      {step.number}
                    </span>
                  </div>

                  {/* Content */}
                  <h3 className="heading-card text-foreground mb-3">
                    {step.title}
                  </h3>
                  <p className="text-body-sm">
                    {step.description}
                  </p>
                </div>

                {/* Arrow connector - mobile/tablet */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center my-4">
                    <div className="w-0.5 h-8 bg-border" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
