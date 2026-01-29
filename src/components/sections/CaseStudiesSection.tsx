import { Button } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";

const caseStudies = [
  {
    company: "TechFlow",
    industry: "SaaS",
    problem:
      "Struggling to scale paid acquisition profitably beyond $50k/month",
    strategy:
      "Rebuilt funnel architecture and launched new creative testing framework",
    result: "+340% revenue in 6 months",
    image: "/case-study-1.png",
  },
  {
    company: "Bloom & Co",
    industry: "D2C Beauty",
    problem:
      "High CAC eating into margins with diminishing returns on Meta ads",
    strategy:
      "Diversified to TikTok + influencer UGC with conversion-optimized landing pages",
    result: "-52% CAC, 3.8x ROAS",
    image: "/case-study-2.png",
  },
  {
    company: "CloudBase",
    industry: "B2B Tech",
    problem:
      "Long sales cycles and low demo booking rates from website traffic",
    strategy:
      "Repositioned messaging + built automated lead nurturing sequences",
    result: "+210% demo bookings",
    image: "/case-study-3.png",
  },
];

export const CaseStudiesSection = () => {
  return (
    <section id="work" className="section-padding bg-gradient-surface">
      <div className="container-wide">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Case Studies
            </p>
            <h2 className="heading-section text-foreground mb-6">
              Real Growth,{" "}
              <span className="text-gradient-accent">Real Results</span>
            </h2>
            <p className="text-body">
              See how we've helped ambitious brands break through plateaus and
              achieve sustainable, scalable growth.
            </p>
          </div>
          <Button variant="outline" size="lg">
            View All Case Studies
            <ArrowUpRight className="ml-2 w-5 h-5" />
          </Button>
        </div>

        {/* Case Studies Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {caseStudies.map((study, index) => (
            <div
              key={study.company}
              className="group relative bg-card rounded-3xl overflow-hidden border border-border/50 transition-all duration-500 hover:shadow-xl hover:-translate-y-2"
            >
              {/* Image header */}
              <div className="h-48 relative overflow-hidden">
                <img
                  src={study.image}
                  alt={study.company}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-4 left-6">
                  <span className="text-xs font-medium text-foreground/90 bg-card/90 backdrop-blur-sm px-3 py-1 rounded-full border border-border/50">
                    {study.industry}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-5">
                <h3 className="text-2xl font-bold text-foreground">
                  {study.company}
                </h3>

                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      Challenge
                    </p>
                    <p className="text-sm text-foreground">{study.problem}</p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">
                      Strategy
                    </p>
                    <p className="text-sm text-foreground">{study.strategy}</p>
                  </div>

                  <div className="pt-2">
                    <p className="text-xs font-semibold text-primary uppercase tracking-wider mb-1">
                      Result
                    </p>
                    <p className="text-xl font-bold text-gradient-primary">
                      {study.result}
                    </p>
                  </div>
                </div>

                {/* CTA */}
                <button className="flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary/80 transition-colors group/btn">
                  Read Full Case Study
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
