import { Button, Heading, Stack, Text } from "@chakra-ui/react";
import { FiLinkedin, FiMail } from "react-icons/fi";
import { Card } from "@/components/common/Card";
import { ExternalLink } from "@/components/common/ExternalLink";
import { Reveal } from "@/components/common/Motion";
import { site } from "@/config/site";

const linkedIn = site.socials.find((s) => s.label === "LinkedIn")!.url;

export const ContactSection = () => (
  <Reveal as="section" id="contact" aria-labelledby="contact-title" py={{ base: 12, md: 16 }}>
    <Card
      textAlign="center"
      py={{ base: 10, md: 14 }}
      bgGradient="linear(to-br, brand.500, brand.700)"
      borderWidth={0}
      color="white"
    >
      <Heading id="contact-title" as="h2" size="xl">
        Let&apos;s build something together
      </Heading>
      <Text mt={3} fontSize="lg" opacity={0.9} maxW="xl" mx="auto">
        Hiring for a backend or full-stack role, or just want to talk engineering? My inbox is open.
      </Text>
      <Stack direction={{ base: "column", sm: "row" }} spacing={3} justify="center" mt={8}>
        <Button as={ExternalLink} href={`mailto:${site.email}`} size="lg" bg="white" color="brand.700" _hover={{ bg: "gray.100" }} leftIcon={<FiMail />}>
          Email me
        </Button>
        <Button
          as={ExternalLink}
          href={linkedIn}
          size="lg"
          variant="outline"
          color="white"
          borderColor="whiteAlpha.700"
          _hover={{ bg: "whiteAlpha.200" }}
          leftIcon={<FiLinkedin />}
        >
          Connect on LinkedIn
        </Button>
      </Stack>
    </Card>
  </Reveal>
);
