import { Box, Heading, Text, type BoxProps } from "@chakra-ui/react";
import type { ReactNode } from "react";
import { Reveal } from "./Motion";

interface SectionProps extends BoxProps {
  id: string;
  eyebrow?: string;
  title: string;
  subtitle?: ReactNode;
}

/** A titled, anchor-able page section with consistent spacing. */
export const Section = ({ id, eyebrow, title, subtitle, children, ...rest }: SectionProps) => (
  <Box as="section" id={id} aria-labelledby={`${id}-title`} py={{ base: 12, md: 16 }} {...rest}>
    <Reveal mb={{ base: 8, md: 10 }}>
      {eyebrow && (
        <Text
          color="accent"
          fontWeight={700}
          fontSize="sm"
          letterSpacing="0.12em"
          textTransform="uppercase"
          mb={2}
        >
          {eyebrow}
        </Text>
      )}
      <Heading id={`${id}-title`} as="h2" size="xl">
        {title}
      </Heading>
      {subtitle && (
        <Text mt={3} color="text.muted" fontSize="lg" maxW="2xl">
          {subtitle}
        </Text>
      )}
    </Reveal>
    {children}
  </Box>
);
