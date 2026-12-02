import { Box, Flex, Heading, HStack, Icon, Image, List, ListIcon, ListItem, Stack, Tag, TagLeftIcon, Text, Wrap, WrapItem } from "@chakra-ui/react";
import { FiCheck, FiChevronRight, FiTrendingUp } from "react-icons/fi";
import { Card } from "@/components/common/Card";
import { Reveal } from "@/components/common/Motion";
import { RichText } from "@/components/common/RichText";
import { Section } from "@/components/common/Section";
import { TechTags } from "@/components/common/TechTag";
import { experience } from "@/data/experience";
import type { Experience } from "@/types";
import { site } from "@/config/site";
import { formatMonth, formatTenure, yearsSince } from "@/utils/date";

/** Trainee › Associate Engineer › Engineer — makes promotions visible at a glance. */
const Progression = ({ steps }: { steps: string[] }) => (
  <Wrap as="ol" aria-label="Promotions" listStyleType="none" spacing={1} align="center" mt={2}>
    {steps.map((step, i) => {
      const isLatest = i === steps.length - 1;
      return (
        <WrapItem as="li" key={step} alignItems="center" gap={1}>
          <Tag size="sm" rounded="full" variant={isLatest ? "solid" : "subtle"} colorScheme={isLatest ? "brand" : "gray"}>
            {step}
          </Tag>
          {!isLatest && <Icon as={FiChevronRight} color="text.muted" aria-hidden />}
        </WrapItem>
      );
    })}
    <WrapItem>
      <Tag size="sm" rounded="full" colorScheme="green" variant="outline" ml={1}>
        <TagLeftIcon as={FiTrendingUp} />
        Promoted ×{steps.length - 1}
      </Tag>
    </WrapItem>
  </Wrap>
);

const ExperienceCard = ({ item }: { item: Experience }) => (
  <Card as="article">
    <Flex gap={4} align="start">
      <Image
        src={item.logo}
        alt={`${item.companyFull} logo`}
        boxSize={12}
        rounded="lg"
        objectFit="contain"
        bg="white"
        p={1}
        borderWidth="1px"
        borderColor="border.subtle"
        loading="lazy"
        flexShrink={0}
      />
      <Box flex={1} minW={0}>
        <Flex justify="space-between" wrap="wrap" columnGap={4} rowGap={1}>
          <Box>
            <Heading as="h3" size="md">
              {item.role} <Text as="span" color="accent">@ {item.companyFull}</Text>
            </Heading>
            {item.progression && <Progression steps={item.progression} />}
          </Box>
          <Stack spacing={0} align={{ base: "start", md: "end" }}>
            <HStack>
              {!item.end && (
                <Tag size="sm" colorScheme="green" rounded="full">
                  Current
                </Tag>
              )}
              <Text fontSize="sm" fontWeight={600}>
                {formatMonth(item.start)} – {item.end ? formatMonth(item.end) : "Present"}
              </Text>
            </HStack>
            <Text fontSize="xs" color="text.muted">
              {formatTenure(item.start, item.end)} · {item.location}
            </Text>
          </Stack>
        </Flex>
        <List spacing={1.5} mt={3}>
          {item.highlights.map((h) => (
            <ListItem key={h} display="flex" alignItems="start">
              <ListIcon as={FiCheck} color="accent" mt={1.5} />
              <Text as="span" color="text.muted">
                <RichText>{h}</RichText>
              </Text>
            </ListItem>
          ))}
        </List>
        <Box mt={3}>
          <TechTags items={item.stack} />
        </Box>
      </Box>
    </Flex>
  </Card>
);

export const ExperienceSection = () => (
  <Section
    id="experience"
    eyebrow="Experience"
    title="Where I've made an impact"
    subtitle={`${yearsSince(site.careerStart)}+ years and ${experience.length} companies — from trainee to ${site.role}.`}
  >
    <Stack spacing={4}>
      {experience.map((item, i) => (
        <Reveal key={item.company} delay={i * 0.05}>
          <ExperienceCard item={item} />
        </Reveal>
      ))}
    </Stack>
  </Section>
);
