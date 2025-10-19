import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const education = [
  {
    degree: "master of design",
    school: "rhode island school of design",
    year: "2016",
  },
  {
    degree: "bachelor of arts in graphic design",
    school: "university of california",
    year: "2014",
  },
];

const EducationSection = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();

  return (
    <section className="mb-24">
      <div 
        ref={titleRef}
        className={`scroll-fade-in ${titleVisible ? 'visible' : ''}`}
      >
        <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-12 tracking-tight">
          education
        </h2>
      </div>
      
      <div className="space-y-10">
        {education.map((edu, index) => {
          const { ref, isVisible } = useScrollAnimation();
          return (
            <div 
              key={index}
              ref={ref}
              className={`scroll-slide-left ${isVisible ? 'visible' : ''} border-l border-border pl-8 hover:border-foreground transition-colors duration-700`}
              style={{ transitionDelay: `${index * 0.15}s` }}
            >
              <h3 className="font-sans text-xl md:text-2xl font-light text-foreground mb-2">
                {edu.degree}
              </h3>
              <p className="font-sans text-base text-muted-foreground mb-1 tracking-wide">
                {edu.school}
              </p>
              <p className="font-sans text-sm text-muted-foreground tracking-widest uppercase">
                {edu.year}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default EducationSection;
