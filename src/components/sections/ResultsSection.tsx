import { TrendingUp, TrendingDown, DollarSign, Users } from "lucide-react";

const metrics = [
  {
    icon: TrendingUp,
    value: "127%",
    label: "Avg. Conversion Increase",
    description: "Across all client campaigns",
    trend: "up" as const,
  },
  {
    icon: TrendingDown,
    value: "42%",
    label: "Reduced CAC",
    description: "Lower customer acquisition cost",
    trend: "down" as const,
  },
  {
    icon: DollarSign,
    value: "$50M+",
    label: "Revenue Generated",
    description: "For our clients collectively",
    trend: "up" as const,
  },
  {
    icon: Users,
    value: "150+",
    label: "Brands Scaled",
    description: "From startups to enterprises",
    trend: "up" as const,
  },
];

export const ResultsSection = () => {
  return (
    <section id="results" className="section-padding bg-background">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Our Impact
          </p>
          <h2 className="heading-section text-foreground mb-6">
            Results That Speak{" "}
            <span className="text-gradient-primary">For Themselves</span>
          </h2>
          <p className="text-body">
            We measure success by one metric: your growth. 
            Here's what we've achieved for brands like yours.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className="relative group bg-card rounded-2xl p-8 border border-border/50 text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
            >
              {/* Icon */}
              <div className={`w-14 h-14 mx-auto rounded-xl ${metric.trend === "up" ? "bg-success/10" : "bg-primary/10"} flex items-center justify-center mb-6`}>
                <metric.icon className={`w-7 h-7 ${metric.trend === "up" ? "text-success" : "text-primary"}`} />
              </div>

              {/* Value */}
              <p className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                {metric.value}
              </p>

              {/* Label */}
              <p className="text-base font-semibold text-foreground mb-1">
                {metric.label}
              </p>

              {/* Description */}
              <p className="text-sm text-muted-foreground">
                {metric.description}
              </p>

              {/* Decorative gradient */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
