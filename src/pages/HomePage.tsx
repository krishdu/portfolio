import { ContactSection } from "@/components/home/ContactSection";
import { EducationSection } from "@/components/home/EducationSection";
import { ExperienceSection } from "@/components/home/ExperienceSection";
import { Hero } from "@/components/home/Hero";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { SkillsSection } from "@/components/home/SkillsSection";
import { useScrollToRequestedSection } from "@/hooks/useSectionNavigation";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const HomePage = () => {
  useScrollToRequestedSection();
  useDocumentTitle();
  return (
    <>
      <Hero />
      <ExperienceSection />
      <SkillsSection />
      <ProjectsSection />
      <EducationSection />
      <ContactSection />
    </>
  );
};

export default HomePage;
