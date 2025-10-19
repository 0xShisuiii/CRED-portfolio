import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const AboutSection = () => {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <section className="mb-24">
      <div 
        ref={ref}
        className={`scroll-fade-in ${isVisible ? 'visible' : ''} max-w-4xl`}
      >
        <h2 className="font-serif text-4xl md:text-5xl font-light text-foreground mb-8 tracking-tight uppercase">
          about
        </h2>
        <p className="font-sans text-lg md:text-xl text-muted-foreground leading-relaxed font-light">
          software developer specializing in web3 and backend engineering with 3+ years 
          of experience building decentralized applications and scalable backend systems. 
          expertise in blockchain development, smart contracts, and cloud infrastructure. 
          co-founder of roguedevs, a non-profit web3 dev collective. winner of starknet 
          winter hackathon 2025.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
