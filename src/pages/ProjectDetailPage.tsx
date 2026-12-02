import { Box, Button, Flex, Heading, HStack, List, ListIcon, ListItem, Stack, Text } from "@chakra-ui/react";
import { FiArrowLeft, FiArrowRight, FiCheck, FiExternalLink, FiGithub } from "react-icons/fi";
import { Navigate, Link as RouterLink, useParams } from "react-router-dom";
import { ExternalLink } from "@/components/common/ExternalLink";
import { MotionBox } from "@/components/common/Motion";
import { TechTags } from "@/components/common/TechTag";
import { ProjectDemo } from "@/components/projects/ProjectDemo";
import { findProject, projects } from "@/data/projects";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const ProjectDetailPage = () => {
  const { slug } = useParams();
  const project = findProject(slug);
  useDocumentTitle(project?.title);

  if (!project) return <Navigate to="/projects" replace />;
  // Old numeric URL (/project/65) → canonical slug URL.
  if (slug !== project.slug) return <Navigate to={`/projects/${project.slug}`} replace />;

  const index = projects.indexOf(project);
  const prev = projects[index - 1];
  const next = projects[index + 1];

  return (
    <MotionBox as="article" py={{ base: 8, md: 12 }} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
      <Button as={RouterLink} to="/projects" variant="link" leftIcon={<FiArrowLeft />} mb={6} color="text.muted">
        All projects
      </Button>

      <Flex justify="space-between" align={{ base: "start", md: "end" }} direction={{ base: "column", md: "row" }} gap={4}>
        <Box>
          <Text color="accent" fontWeight={700} fontSize="sm" letterSpacing="0.12em" textTransform="uppercase">
            {project.year}
          </Text>
          <Heading as="h1" size="2xl" mt={1}>
            {project.title}
          </Heading>
          <Text mt={3} fontSize="lg" color="text.muted" maxW="2xl">
            {project.tagline}
          </Text>
        </Box>
        <HStack spacing={3}>
          {project.liveUrl && (
            <Button as={ExternalLink} href={project.liveUrl} colorScheme="brand" leftIcon={<FiExternalLink />}>
              Live demo
            </Button>
          )}
          <Button as={ExternalLink} href={project.githubUrl} variant="outline" leftIcon={<FiGithub />}>
            Source code
          </Button>
        </HStack>
      </Flex>

      <Box mt={8}>
        <ProjectDemo src={project.demo} title={project.title} />
      </Box>

      <Stack direction={{ base: "column", md: "row" }} spacing={{ base: 8, md: 12 }} mt={10}>
        <Box flex={2}>
          <Heading as="h2" size="md" mb={3}>
            About the project
          </Heading>
          <Text color="text.muted" fontSize="lg">
            {project.description}
          </Text>
          <List spacing={2} mt={5}>
            {project.highlights.map((h) => (
              <ListItem key={h} display="flex" alignItems="start">
                <ListIcon as={FiCheck} color="accent" mt={1.5} />
                {h}
              </ListItem>
            ))}
          </List>
        </Box>
        <Box flex={1}>
          <Heading as="h2" size="md" mb={3}>
            Tech stack
          </Heading>
          <TechTags items={project.stack} size="md" />
        </Box>
      </Stack>

      <Flex as="nav" aria-label="More projects" justify="space-between" mt={14} pt={6} borderTopWidth="1px" borderColor="border.subtle" gap={4}>
        {prev ? (
          <Button as={RouterLink} to={`/projects/${prev.slug}`} variant="ghost" leftIcon={<FiArrowLeft />}>
            {prev.title}
          </Button>
        ) : (
          <span />
        )}
        {next && (
          <Button as={RouterLink} to={`/projects/${next.slug}`} variant="ghost" rightIcon={<FiArrowRight />}>
            {next.title}
          </Button>
        )}
      </Flex>
    </MotionBox>
  );
};

export default ProjectDetailPage;
