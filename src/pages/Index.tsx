import ResumeHeader from "@/components/ResumeHeader";
import AboutSection from "@/components/AboutSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import HighlightsSection from "@/components/HighlightsSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background font-sans">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <ResumeHeader />
        <AboutSection />
        <ExperienceSection />
        <ProjectsSection />
        <HighlightsSection />
      </div>
    </div>
  );
};

export default Index;
