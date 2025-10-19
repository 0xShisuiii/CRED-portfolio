import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const skills = [
  "ui/ux design",
  "design systems",
  "figma",
  "user research",
  "prototyping",
  "interaction design",
  "visual design",
  "design thinking",
  "html/css",
  "responsive design",
];

const SkillsSection = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();
  const { ref: gridRef, isVisible: gridVisible } = useScrollAnimation({ threshold: 0.1 });

  return (
    <section className="mb-24">
      <div 
        ref={titleRef}
        className={`scroll-fade-in ${titleVisible ? 'visible' : ''}`}
      >
        <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-12 tracking-tight">
          skills
        </h2>
      </div>
      
      <div 
        ref={gridRef}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
      >
        {skills.map((skill, index) => (
          <div 
            key={index}
            className={`scroll-fade-in ${gridVisible ? 'visible' : ''} font-sans text-sm md:text-base text-muted-foreground hover:text-foreground transition-colors duration-500 tracking-wide border-b border-border hover:border-foreground pb-3`}
            style={{ transitionDelay: `${index * 0.05}s` }}
          >
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
