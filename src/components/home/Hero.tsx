import {
  Avatar,
  Badge,
  Box,
  Button,
  Flex,
  Heading,
  HStack,
  SimpleGrid,
  Stack,
  Stat,
  StatLabel,
  StatNumber,
  Text,
} from "@chakra-ui/react";
import { FiArrowRight, FiDownload, FiMail } from "react-icons/fi";
import avatar from "@/assets/images/avatar.webp";
import { MotionBox } from "@/components/common/Motion";
import { ExternalLink } from "@/components/common/ExternalLink";
import { SocialLinks } from "@/components/layout/Footer";
import { impactStats, site } from "@/config/site";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import { yearsSince } from "@/utils/date";

const stats = [{ value: `${yearsSince(site.careerStart)}+`, label: "years building production software" }, ...impactStats];

export const Hero = () => {
  const goToSection = useSectionNavigation();

  return (
    <Box as="section" aria-label="Introduction" position="relative" pt={{ base: 12, md: 20 }} pb={{ base: 8, md: 12 }}>
      {/* Decorative glow */}
      <Box
        aria-hidden
        position="absolute"
        inset={0}
        zIndex={-1}
        bgGradient="radial(circle at 85% 10%, brand.200, transparent 45%)"
        opacity={0.35}
        _dark={{ opacity: 0.12 }}
        pointerEvents="none"
      />
      <Flex direction={{ base: "column-reverse", md: "row" }} align={{ base: "start", md: "center" }} gap={{ base: 8, md: 12 }}>
        <MotionBox flex={1} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <Badge colorScheme="brand" variant="subtle" rounded="full" px={3} py={1} mb={4} textTransform="none" fontSize="sm">
            {site.role} @ {site.company}
          </Badge>
          <Heading as="h1" fontSize={{ base: "4xl", md: "6xl" }} lineHeight={1.05} fontWeight={800}>
            Hi, I&apos;m {site.shortName}.
            <Box as="span" display="block" color="accent">
              {site.headline}.
            </Box>
          </Heading>
          <Text mt={5} fontSize={{ base: "lg", md: "xl" }} color="text.muted" maxW="2xl">
            {site.pitch}
          </Text>

          <Stack direction={{ base: "column", sm: "row" }} spacing={3} mt={8}>
            <Button colorScheme="brand" size="lg" rightIcon={<FiArrowRight />} onClick={() => goToSection("experience")}>
              See my experience
            </Button>
            <Button as={ExternalLink} href={`mailto:${site.email}`} size="lg" variant="outline" leftIcon={<FiMail />}>
              {site.email}
            </Button>
            {site.resumeUrl && (
              <Button as={ExternalLink} href={site.resumeUrl} size="lg" variant="ghost" leftIcon={<FiDownload />}>
                Résumé
              </Button>
            )}
          </Stack>
          <HStack mt={6} ml={-2}>
            <SocialLinks />
          </HStack>
        </MotionBox>

        <MotionBox initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}>
          <Avatar
            src={avatar}
            name={site.name}
            boxSize={{ base: "120px", md: "220px" }}
            borderWidth="4px"
            borderColor="bg.surface"
            shadow="xl"
          />
        </MotionBox>
      </Flex>

      <SimpleGrid columns={{ base: 2, md: 4 }} spacing={{ base: 5, md: 6 }} mt={{ base: 10, md: 14 }}>
        {stats.map((s) => (
          <Stat key={s.label} borderLeftWidth="3px" borderColor="accent" pl={{ base: 3, md: 4 }}>
            <StatNumber fontSize={{ base: "2xl", md: "4xl" }} fontFamily="heading" fontWeight={800}>
              {s.value}
            </StatNumber>
            <StatLabel color="text.muted" fontSize={{ base: "xs", md: "sm" }}>
              {s.label}
            </StatLabel>
          </Stat>
        ))}
      </SimpleGrid>
    </Box>
  );
};
