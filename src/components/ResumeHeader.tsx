import { Github, Mail, Linkedin } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import Logo from "./Logo";

const ResumeHeader = () => {
  const { ref: titleRef, isVisible: titleVisible } = useScrollAnimation({ threshold: 0.2 });
  const { ref: subtitleRef, isVisible: subtitleVisible } = useScrollAnimation({ threshold: 0.2 });
  const { ref: linksRef, isVisible: linksVisible } = useScrollAnimation({ threshold: 0.2 });

  return (
    <header className="mb-24">
      <div className="mb-8">
        <Logo />
      </div>
      
      <div 
        ref={titleRef}
        className={`scroll-fade-in ${titleVisible ? 'visible' : ''}`}
      >
        <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-light text-foreground mb-6 tracking-tight leading-none">
          Arijeet Ghosh
        </h1>
      </div>
      
      <div 
        ref={subtitleRef}
        className={`scroll-fade-in ${subtitleVisible ? 'visible' : ''}`}
        style={{ transitionDelay: '0.2s' }}
      >
        <p className="font-sans text-xl md:text-2xl text-muted-foreground mb-12 font-light tracking-wide">
          software developer | web3 & backend engineer
        </p>
      </div>
      
      <div 
        ref={linksRef}
        className={`scroll-fade-in ${linksVisible ? 'visible' : ''} flex flex-col md:flex-row gap-6 text-muted-foreground font-sans text-sm tracking-wider`}
        style={{ transitionDelay: '0.4s' }}
      >
        <a 
          href="https://github.com/0xShisuiii" 
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 hover:text-foreground transition-colors duration-500 group"
        >
          <Github className="w-4 h-4 group-hover:scale-110 transition-transform duration-500" />
          <span>github</span>
        </a>
        <a 
          href="https://www.linkedin.com/in/arijeet-ghosh/" 
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 hover:text-foreground transition-colors duration-500 group"
        >
          <Linkedin className="w-4 h-4 group-hover:scale-110 transition-transform duration-500" />
          <span>linkedin</span>
        </a>
        <a 
          href="mailto:arijeetghosh251@gmail.com" 
          className="flex items-center gap-3 hover:text-foreground transition-colors duration-500 group"
        >
          <Mail className="w-4 h-4 group-hover:scale-110 transition-transform duration-500" />
          <span>arijeetghosh251@gmail.com</span>
        </a>
      </div>
    </header>
  );
};

export default ResumeHeader;
