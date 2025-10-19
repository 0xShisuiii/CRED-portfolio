const Logo = () => {
  return (
    <div className="logo-container">
      <svg 
        width="60" 
        height="60" 
        viewBox="0 0 60 60" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        className="logo-svg"
      >
        {/* Shield outline */}
        <path
          d="M30 5 L50 15 L50 35 Q50 50 30 55 Q10 50 10 35 L10 15 Z"
          className="logo-shield"
          strokeWidth="1"
        />
        
        {/* A letter */}
        <path
          d="M20 38 L25 25 L30 38 M22 34 L28 34"
          className="logo-letter logo-letter-a"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* G letter */}
        <path
          d="M42 28 Q37 23 32 28 Q32 33 37 38 Q42 38 42 33 L42 30 L38 30"
          className="logo-letter logo-letter-g"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        
        {/* Decorative lines */}
        <line x1="30" y1="5" x2="30" y2="12" className="logo-line logo-line-1" strokeWidth="0.5" />
        <line x1="18" y1="12" x2="42" y2="12" className="logo-line logo-line-2" strokeWidth="0.5" />
        <line x1="15" y1="20" x2="45" y2="20" className="logo-line logo-line-3" strokeWidth="0.5" />
      </svg>
      
      <style>{`
        .logo-container {
          position: relative;
          display: inline-block;
        }

        .logo-svg {
          filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.1));
        }

        .logo-shield {
          stroke: hsl(var(--foreground));
          fill: none;
          stroke-dasharray: 200;
          stroke-dashoffset: 200;
          animation: drawShield 2s ease-out forwards;
        }

        .logo-letter {
          stroke: hsl(var(--foreground));
          fill: none;
          stroke-dasharray: 50;
          stroke-dashoffset: 50;
        }

        .logo-letter-a {
          animation: drawLetter 1s ease-out 0.8s forwards;
        }

        .logo-letter-g {
          animation: drawLetter 1s ease-out 1s forwards;
        }

        .logo-line {
          stroke: hsl(var(--muted-foreground));
          opacity: 0;
        }

        .logo-line-1 {
          animation: fadeInLine 0.5s ease-out 1.5s forwards;
        }

        .logo-line-2 {
          animation: fadeInLine 0.5s ease-out 1.6s forwards;
        }

        .logo-line-3 {
          animation: fadeInLine 0.5s ease-out 1.7s forwards;
        }

        @keyframes drawShield {
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes drawLetter {
          to {
            stroke-dashoffset: 0;
          }
        }

        @keyframes fadeInLine {
          to {
            opacity: 0.3;
          }
        }

        .logo-svg:hover .logo-shield {
          stroke: hsl(var(--foreground));
          filter: drop-shadow(0 0 12px rgba(255, 255, 255, 0.3));
          transition: all 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .logo-svg:hover .logo-letter {
          stroke: hsl(var(--foreground));
          filter: drop-shadow(0 0 8px rgba(255, 255, 255, 0.2));
          transition: all 0.6s cubic-bezier(0.22, 1, 0.36, 1);
        }
      `}</style>
    </div>
  );
};

export default Logo;
