import {
  Avatar,
  Box,
  Button,
  Container,
  Drawer,
  DrawerBody,
  DrawerCloseButton,
  DrawerContent,
  DrawerOverlay,
  Flex,
  HStack,
  IconButton,
  Link,
  Text,
  VStack,
  useDisclosure,
} from "@chakra-ui/react";
import { FiMenu } from "react-icons/fi";
import { Link as RouterLink, NavLink } from "react-router-dom";
import avatar from "@/assets/images/avatar.webp";
import { sections, site } from "@/config/site";
import { useSectionNavigation } from "@/hooks/useSectionNavigation";
import { ColorModeToggle } from "./ColorModeToggle";

const pageLinks = [
  { to: "/projects", label: "All Projects" },
  { to: "/blog", label: "Writing" },
];

const linkStyles = {
  px: 3,
  py: 2,
  rounded: "md",
  fontWeight: 500,
  fontSize: "sm",
  color: "text.muted",
  _hover: { color: "accent", bg: "blackAlpha.50", _dark: { bg: "whiteAlpha.100" } },
} as const;

export const Navbar = () => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const goToSection = useSectionNavigation();

  const sectionLinks = sections.filter((s) => s.id !== "contact");

  const handleSection = (id: string) => {
    onClose();
    goToSection(id);
  };

  return (
    <Box
      as="header"
      position="sticky"
      top={0}
      zIndex="sticky"
      bg="bg.nav"
      backdropFilter="saturate(180%) blur(10px)"
      borderBottomWidth="1px"
      borderColor="border.subtle"
    >
      <Container maxW="6xl">
        <Flex as="nav" aria-label="Main" h={16} align="center" justify="space-between" gap={4}>
          <Link as={RouterLink} to="/" display="flex" alignItems="center" gap={3} _hover={{}} aria-label="Home">
            <Avatar size="sm" src={avatar} name={site.name} />
            <Text fontFamily="heading" fontWeight={700} display={{ base: "none", sm: "block" }}>
              {site.name}
            </Text>
          </Link>

          <HStack spacing={1} display={{ base: "none", lg: "flex" }}>
            {sectionLinks.map((s) => (
              <Button key={s.id} variant="unstyled" h="auto" {...linkStyles} onClick={() => handleSection(s.id)}>
                {s.label}
              </Button>
            ))}
            {pageLinks.map((p) => (
              <Link key={p.to} as={NavLink} to={p.to} {...linkStyles} _activeLink={{ color: "accent" }}>
                {p.label}
              </Link>
            ))}
          </HStack>

          <HStack spacing={2}>
            <ColorModeToggle />
            <Button
              colorScheme="brand"
              size="sm"
              display={{ base: "none", md: "inline-flex" }}
              onClick={() => handleSection("contact")}
            >
              Contact me
            </Button>
            <IconButton
              aria-label="Open menu"
              icon={<FiMenu />}
              variant="ghost"
              display={{ base: "inline-flex", lg: "none" }}
              onClick={onOpen}
            />
          </HStack>
        </Flex>
      </Container>

      <Drawer isOpen={isOpen} onClose={onClose} placement="right" size="xs">
        <DrawerOverlay />
        <DrawerContent>
          <DrawerCloseButton />
          <DrawerBody pt={14}>
            <VStack as="nav" aria-label="Mobile" align="stretch" spacing={1}>
              {sections.map((s) => (
                <Button key={s.id} variant="ghost" justifyContent="flex-start" onClick={() => handleSection(s.id)}>
                  {s.label}
                </Button>
              ))}
              {pageLinks.map((p) => (
                <Button key={p.to} as={RouterLink} to={p.to} variant="ghost" justifyContent="flex-start" onClick={onClose}>
                  {p.label}
                </Button>
              ))}
            </VStack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>
    </Box>
  );
};
