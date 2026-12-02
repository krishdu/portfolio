import { Button, Center, SimpleGrid } from "@chakra-ui/react";
import { FiArrowRight } from "react-icons/fi";
import { Link as RouterLink } from "react-router-dom";
import { Reveal } from "@/components/common/Motion";
import { Section } from "@/components/common/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { featuredProjects, projects } from "@/data/projects";

export const ProjectsSection = () => (
  <Section
    id="projects"
    eyebrow="Projects"
    title="Things I've built"
    subtitle="Side projects where I explore new stacks end to end — most are live, all are open source."
  >
    <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} spacing={5}>
      {featuredProjects.map((p, i) => (
        <Reveal key={p.slug} delay={(i % 3) * 0.06} h="100%">
          <ProjectCard project={p} />
        </Reveal>
      ))}
    </SimpleGrid>
    {projects.length > featuredProjects.length && (
      <Center mt={8}>
        <Button as={RouterLink} to="/projects" variant="ghost" rightIcon={<FiArrowRight />}>
          View all {projects.length} projects
        </Button>
      </Center>
    )}
  </Section>
);
