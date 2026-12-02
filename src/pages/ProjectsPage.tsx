import { SimpleGrid } from "@chakra-ui/react";
import { Reveal } from "@/components/common/Motion";
import { Section } from "@/components/common/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/data/projects";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const ProjectsPage = () => {
  useDocumentTitle("Projects");
  return (
    <Section
      id="all-projects"
      eyebrow="Projects"
      title="All projects"
      subtitle="Everything from production-style Spring Boot services to my first vanilla JavaScript experiments."
    >
      <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={5}>
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={(i % 3) * 0.06} h="100%">
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </SimpleGrid>
    </Section>
  );
};

export default ProjectsPage;
