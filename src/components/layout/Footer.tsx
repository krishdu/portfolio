import { Box, Container, Flex, HStack, IconButton, Text } from "@chakra-ui/react";
import { site } from "@/config/site";
import { ExternalLink } from "@/components/common/ExternalLink";

export const SocialLinks = ({ size = "md" }: { size?: "sm" | "md" | "lg" }) => (
  <HStack spacing={1}>
    {site.socials.map(({ label, url, icon: Icon }) => (
      <IconButton
        key={label}
        as={ExternalLink}
        href={url}
        aria-label={label}
        title={label}
        icon={<Icon />}
        variant="ghost"
        size={size}
        isRound
      />
    ))}
  </HStack>
);

export const Footer = () => (
  <Box as="footer" borderTopWidth="1px" borderColor="border.subtle" mt={8}>
    <Container maxW="6xl" py={6}>
      <Flex direction={{ base: "column-reverse", sm: "row" }} align="center" justify="space-between" gap={3}>
        <Text fontSize="sm" color="text.muted">
          © {new Date().getFullYear()} {site.name}. Built with React, TypeScript & Chakra UI.
        </Text>
        <SocialLinks size="sm" />
      </Flex>
    </Container>
  </Box>
);
