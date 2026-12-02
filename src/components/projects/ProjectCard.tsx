import { Box, Button, Flex, Heading, HStack, Image, LinkBox, LinkOverlay, Text } from "@chakra-ui/react";
import { FiExternalLink, FiGithub } from "react-icons/fi";
import { Link as RouterLink } from "react-router-dom";
import { Card, interactiveCard } from "@/components/common/Card";
import { ExternalLink } from "@/components/common/ExternalLink";
import { TechTags } from "@/components/common/TechTag";
import type { Project } from "@/types";

export const ProjectCard = ({ project }: { project: Project }) => (
  <Card as={LinkBox} {...interactiveCard} h="100%" display="flex" flexDirection="column">
    <Flex gap={4} align="center" mb={3}>
      <Image
        src={project.logo}
        alt=""
        boxSize={12}
        rounded="xl"
        objectFit="cover"
        loading="lazy"
        borderWidth="1px"
        borderColor="border.subtle"
      />
      <Box>
        <Heading as="h3" size="md">
          <LinkOverlay as={RouterLink} to={`/projects/${project.slug}`}>
            {project.title}
          </LinkOverlay>
        </Heading>
        <Text fontSize="sm" color="text.muted">
          {project.year}
        </Text>
      </Box>
    </Flex>
    <Text color="text.muted" mb={4} flex={1}>
      {project.tagline}
    </Text>
    <TechTags items={project.stack} />
    {/* Links sit above the overlay so they stay independently clickable. */}
    <HStack mt={4} spacing={2} position="relative" zIndex={1}>
      {project.liveUrl && (
        <Button as={ExternalLink} href={project.liveUrl} size="sm" colorScheme="brand" variant="solid" leftIcon={<FiExternalLink />}>
          Live demo
        </Button>
      )}
      <Button as={ExternalLink} href={project.githubUrl} size="sm" variant="outline" leftIcon={<FiGithub />}>
        Code
      </Button>
    </HStack>
  </Card>
);
