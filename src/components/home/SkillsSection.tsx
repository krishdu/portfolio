import { Badge, Flex, Heading, SimpleGrid, Text } from "@chakra-ui/react";
import { Card } from "@/components/common/Card";
import { Reveal } from "@/components/common/Motion";
import { Section } from "@/components/common/Section";
import { TechTags } from "@/components/common/TechTag";
import { skillGroups } from "@/data/skills";
import type { SkillGroup } from "@/types";

const SkillCard = ({ group }: { group: SkillGroup }) => (
  <Card
    h="100%"
    {...(group.featured && {
      borderColor: "accent",
      borderWidth: "2px",
      bgGradient: "linear(to-br, brand.50, transparent 60%)",
      _dark: { bgGradient: "linear(to-br, rgba(13, 159, 151, 0.15), transparent 60%)" },
    })}
  >
    <Flex align="center" gap={2} mb={1}>
      <Heading as="h3" size="md">
        {group.title}
      </Heading>
      {group.featured && (
        <Badge colorScheme="brand" rounded="full" px={2}>
          Current focus
        </Badge>
      )}
    </Flex>
    <Text fontSize="sm" color="text.muted" mb={4}>
      {group.caption}
    </Text>
    <TechTags items={group.skills} size="md" />
  </Card>
);

export const SkillsSection = () => {
  const featured = skillGroups.filter((g) => g.featured);
  const rest = skillGroups.filter((g) => !g.featured);
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="AI on a foundation of scale"
      subtitle="Generative-AI tooling built on years of production backend and distributed-systems engineering."
    >
      {featured.map((g) => (
        <Reveal key={g.title} mb={5}>
          <SkillCard group={g} />
        </Reveal>
      ))}
      <SimpleGrid columns={{ base: 1, md: 2 }} spacing={5}>
        {rest.map((g, i) => (
          <Reveal key={g.title} delay={(i % 2) * 0.08} h="100%">
            <SkillCard group={g} />
          </Reveal>
        ))}
      </SimpleGrid>
    </Section>
  );
};
