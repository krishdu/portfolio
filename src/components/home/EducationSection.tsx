import { Box, Flex, Heading, Icon, Image, List, ListItem, SimpleGrid, Stack, Text } from "@chakra-ui/react";
import { FaAward } from "react-icons/fa";
import { Card } from "@/components/common/Card";
import { Reveal } from "@/components/common/Motion";
import { Section } from "@/components/common/Section";
import { TechTags } from "@/components/common/TechTag";
import { certifications, education } from "@/data/education";

export const EducationSection = () => {
  return (
    <Section id="education" eyebrow="Education" title="Education & certifications">
      <SimpleGrid columns={{ base: 1, lg: 2 }} spacing={5}>
        <Stack spacing={5}>
          {education.map((e) => (
            <Reveal key={e.institute}>
              <Card as="article">
                <Flex gap={4} align="start">
                  <Image
                    src={e.logo}
                    alt={`${e.institute} logo`}
                    boxSize={12}
                    rounded="lg"
                    objectFit="contain"
                    bg="white"
                    p={1}
                    loading="lazy"
                  />
                  <Box>
                    <Heading as="h3" size="md">
                      {e.degree}
                    </Heading>
                    <Text fontWeight={600} color="accent">
                      {e.institute}
                    </Text>
                    <Text fontSize="sm" color="text.muted" mb={3}>
                      {[e.period, e.grade, e.location].filter(Boolean).join(" · ")}
                    </Text>
                    <TechTags items={e.focus} />
                  </Box>
                </Flex>
              </Card>
            </Reveal>
          ))}
        </Stack>
        <Reveal>
          <Card as="article" h="100%">
            <Heading as="h3" size="md" mb={4}>
              Certifications & achievements
            </Heading>
            <List spacing={4}>
              {certifications.map((a) => (
                <ListItem key={a.title} display="flex" gap={3}>
                  <Icon as={FaAward} color="accent" mt={1} flexShrink={0} />
                  <Box>
                    <Text fontWeight={600}>
                      {a.title}{" "}
                      <Text as="span" fontWeight={400} color="text.muted" fontSize="sm">
                        · {a.meta}
                      </Text>
                    </Text>
                    <Text fontSize="sm" color="text.muted">
                      {a.description}
                    </Text>
                  </Box>
                </ListItem>
              ))}
            </List>
          </Card>
        </Reveal>
      </SimpleGrid>
    </Section>
  );
};
