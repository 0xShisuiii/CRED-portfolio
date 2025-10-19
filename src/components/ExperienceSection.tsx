import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const experiences = [
  {
    title: "sde 1",
    company: "hashstack finance",
    period: "may 2024 — feb 2025",
    highlights: [
      "built sdks around cairo 2 smart contracts enabling under-collateralized lending",
      "managed aws infrastructure (ec2, lambda, codepipeline) for monitoring and airdrop snapshots",
      "designed token distribution logic for strk incentives (~$9.6k/week)",
      "developed modular lending/spending platform across multiple blockchains (aave, compound)",
    ],
  },
  {
    title: "software developer",
    company: "growexx",
    period: "dec 2022 — mar 2024",
    highlights: [
      "developed google and teams apps to automate daily scrums with jira integration",
      "built various adhoc projects including cipher application enabling file-in-file encryption/decryption",
      "developed a rag platform for employee metrics and assignment tracking",
      "integrated stripe for payments and subscription-based access for client dashboards",
    ],
  },
  {
    title: "backend developer",
    company: "kazam ev tech",
    period: "sep 2021 — dec 2022",
    highlights: [
      "core team member — developed ev charger management dashboard for 4k+ devices",
      "oversaw end-to-end backend health across various in-house and white-labeled applications. Built systems for telemetry packet monitoring and data reliability",
      "integrated OpenAdr protocol for grid analytics and client-side charging applications",
      "handled popular clients in last minute delivery sector for charging station integrations and customer-first feature deployments"
    ],
  },
];

const ExperienceSection = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();

  return (
    <section className="mb-24">
      <div 
        ref={titleRef}
        className={`scroll-fade-in ${titleVisible ? 'visible' : ''}`}
      >
        <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-12 tracking-tight uppercase">
          experience
        </h2>
      </div>
      
      <div className="space-y-16">
        {experiences.map((exp, index) => {
          const { ref, isVisible } = useScrollAnimation();
          return (
            <div 
              key={index}
              ref={ref}
              className={`scroll-slide-left ${isVisible ? 'visible' : ''} border-l border-border pl-8 hover:border-foreground transition-colors duration-700`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              <div className="mb-4">
                <h3 className="font-sans text-xl md:text-2xl font-light text-foreground mb-2">
                  {exp.title}
                </h3>
                <p className="font-sans text-base text-muted-foreground mb-1 tracking-wide">
                  {exp.company}
                </p>
                <p className="font-sans text-sm text-muted-foreground tracking-widest uppercase">
                  {exp.period}
                </p>
              </div>
              
              <ul className="space-y-3">
                {exp.highlights.map((highlight, i) => (
                  <li key={i} className="font-sans text-base md:text-lg text-muted-foreground leading-relaxed font-light max-w-3xl flex">
                    <span className="mr-3 text-foreground">•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default ExperienceSection;
