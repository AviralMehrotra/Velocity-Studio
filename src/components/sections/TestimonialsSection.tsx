const testimonials = [
  {
    quote: "Finally, a growth team that actually delivers. Our ROAS went from 1.8x to 4.2x in just three months.",
    author: "Sarah Chen",
    role: "Founder",
    company: "Bloom & Co",
    initials: "SC",
  },
  {
    quote: "They don't just execute—they think strategically about our entire business. Worth every penny.",
    author: "Marcus Webb",
    role: "CMO",
    company: "CloudBase",
    initials: "MW",
  },
  {
    quote: "The best decision we made was partnering with Velocity. Clear communication, real results, no BS.",
    author: "Alex Patel",
    role: "Co-founder",
    company: "NexGen Labs",
    initials: "AP",
  },
];

export const TestimonialsSection = () => {
  return (
    <section className="section-padding bg-gradient-surface">
      <div className="container-wide">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            Client Love
          </p>
          <h2 className="heading-section text-foreground">
            Trusted by Growth-Focused{" "}
            <span className="text-gradient-accent">Founders</span>
          </h2>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.author}
              className="bg-card rounded-2xl p-8 border border-border/50 transition-all duration-300 hover:shadow-lg"
            >
              {/* Quote */}
              <p className="text-foreground mb-8 leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-primary flex items-center justify-center text-primary-foreground font-semibold">
                  {testimonial.initials}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
