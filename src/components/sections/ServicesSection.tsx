import { Target, Rocket, LineChart, Megaphone } from "lucide-react";

const services = [
  {
    icon: Target,
    title: "Brand Strategy & Positioning",
    description: "Define your unique market position and build a brand that resonates with your ideal customers and commands premium pricing.",
    color: "primary" as const,
  },
  {
    icon: Rocket,
    title: "Performance Marketing",
    description: "Data-driven paid acquisition across Meta, Google, and TikTok that scales profitably while maintaining target CAC.",
    color: "accent" as const,
  },
  {
    icon: LineChart,
    title: "Conversion Optimization",
    description: "Turn more visitors into customers through systematic A/B testing, UX improvements, and funnel optimization.",
    color: "violet" as const,
  },
  {
    icon: Megaphone,
    title: "Content & Campaign Strategy",
    description: "Strategic content that builds authority, drives organic traffic, and supports your paid acquisition efforts.",
    color: "success" as const,
  },
];

const colorClasses = {
  primary: {
    bg: "bg-primary/10",
    icon: "text-primary",
    border: "group-hover:border-primary/30",
  },
  accent: {
    bg: "bg-accent/10",
    icon: "text-accent",
    border: "group-hover:border-accent/30",
  },
  violet: {
    bg: "bg-violet/10",
    icon: "text-violet",
    border: "group-hover:border-violet/30",
  },
  success: {
    bg: "bg-success/10",
    icon: "text-success",
    border: "group-hover:border-success/30",
  },
};

export const ServicesSection = () => {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container-wide">
        {/* Header */}
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Our Services
          </p>
          <h2 className="heading-section text-foreground mb-6">
            Growth Solutions,{" "}
            <span className="text-gradient-primary">Not Generic Services</span>
          </h2>
          <p className="text-body">
            Every service is designed to drive measurable business outcomes. 
            We focus on what moves the needle for your growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => {
            const colors = colorClasses[service.color];
            return (
              <div
                key={service.title}
                className={`group relative bg-card rounded-2xl p-8 border border-border/50 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${colors.border}`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl ${colors.bg} flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110`}>
                  <service.icon className={`w-7 h-7 ${colors.icon}`} />
                </div>

                {/* Content */}
                <h3 className="heading-card text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-body-sm">
                  {service.description}
                </p>

                {/* Hover accent line */}
                <div className={`absolute bottom-0 left-8 right-8 h-1 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${colors.bg}`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
