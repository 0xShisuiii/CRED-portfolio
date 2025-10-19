import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { Award, Users } from "lucide-react";

const highlights = [
  {
    icon: Award,
    title: "winner — starknet winter hackathon 2025",
    description: "recognized for innovative blockchain solutions",
  },
  {
    icon: Users,
    title: "co-founder — roguedevs",
    description: "a non-profit web3 dev collective building open-source projects",
  },
];

const HighlightsSection = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();

  return (
    <section className="mb-24">
      <div 
        ref={titleRef}
        className={`scroll-fade-in ${titleVisible ? 'visible' : ''}`}
      >
        <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-12 tracking-tight uppercase">
          highlights
        </h2>
      </div>
      
      <div className="space-y-8">
        {highlights.map((highlight, index) => {
          const { ref, isVisible } = useScrollAnimation();
          const Icon = highlight.icon;
          return (
            <div 
              key={index}
              ref={ref}
              className={`scroll-fade-in ${isVisible ? 'visible' : ''} flex gap-6 items-start`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center border border-border group-hover:border-foreground transition-colors duration-500">
                <Icon className="w-6 h-6 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-sans text-lg md:text-xl font-light text-foreground mb-2">
                  {highlight.title}
                </h3>
                <p className="font-sans text-base text-muted-foreground leading-relaxed font-light max-w-2xl">
                  {highlight.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default HighlightsSection;

