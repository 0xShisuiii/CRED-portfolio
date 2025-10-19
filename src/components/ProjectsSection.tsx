import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import kanshiImg from "@/assets/github.png";
import sniqImg from "@/assets/sniq.png";
import wplImg from "@/assets/wpl.png";

const projects = [
  {
    name: "kanshi",
    description: "rust-based starknet event indexer using apibara dna",
    github: "https://github.com/roguedevs-hq/kanshi",
    tags: ["rust", "starknet", "indexer"],
    image: kanshiImg,
  },
  {
    name: "sniq",
    description: "telegram-based starknet meme coin sniper & dapp",
    website: "https://sniq.fun/",
    tags: ["telegram", "starknet", "web3"],
    image: sniqImg,
  },
  {
    name: "wpl",
    description: "web3 freelance platform in collaboration with starkware, $7k+ tvl",
    website: "https://www.thewp1.xyz/",
    tags: ["web3", "freelance", "starkware"],
    image: wplImg,
  },
];

const ProjectsSection = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation();

  return (
    <section className="mb-24">
      <div 
        ref={titleRef}
        className={`scroll-fade-in ${titleVisible ? 'visible' : ''}`}
      >
        <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-12 tracking-tight uppercase">
          projects
        </h2>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.map((project, index) => {
          const { ref, isVisible } = useScrollAnimation();
          return (
            <Card 
              key={index}
              ref={ref}
              className={`scroll-fade-in ${isVisible ? 'visible' : ''} group relative overflow-hidden bg-background/40 backdrop-blur-sm border border-border/50 hover:border-foreground/30 transition-all duration-700 hover:bg-background/60`}
              style={{ transitionDelay: `${index * 0.1}s` }}
            >
              {/* Subtle background image on hover */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-[0.15] transition-opacity duration-700 bg-cover bg-center bg-no-repeat"
                style={{ backgroundImage: `url(${project.image})` }}
              />
              
              <CardContent className="p-8 relative z-10">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="font-sans text-xl md:text-2xl font-light text-foreground tracking-tight">
                    {project.name}
                  </h3>
                  <div className="flex gap-3 flex-shrink-0 ml-4">
                    {project.github && (
                      <a 
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors duration-500 hover:scale-110 transform"
                      >
                        <Github className="w-5 h-5" />
                      </a>
                    )}
                    {project.website && (
                      <a 
                        href={project.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-muted-foreground hover:text-foreground transition-colors duration-500 hover:scale-110 transform"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </a>
                    )}
                  </div>
                </div>
                
                <p className="font-sans text-sm md:text-base text-muted-foreground leading-relaxed font-light mb-6">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, i) => (
                    <span 
                      key={i}
                      className="font-sans text-xs text-muted-foreground border border-border/50 px-3 py-1 tracking-wider uppercase backdrop-blur-sm bg-background/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </section>
  );
};

export default ProjectsSection;

