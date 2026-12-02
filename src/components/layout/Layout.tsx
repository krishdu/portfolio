import { Box, Center, Container, Spinner } from "@chakra-ui/react";
import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Footer } from "./Footer";
import { Navbar } from "./Navbar";

/** Reset scroll on page change, unless a section scroll was requested. */
const ScrollRestoration = () => {
  const { pathname, state } = useLocation();
  useEffect(() => {
    if (!(state as { section?: string } | null)?.section) window.scrollTo(0, 0);
  }, [pathname, state]);
  return null;
};

export const Layout = () => (
  <Box minH="100vh" display="flex" flexDirection="column">
    <Box
      as="a"
      href="#main"
      position="absolute"
      left="-999px"
      _focus={{ left: 4, top: 4, zIndex: "skipLink", bg: "bg.surface", p: 3, rounded: "md", shadow: "md" }}
      onClick={(e: React.MouseEvent) => {
        e.preventDefault();
        document.getElementById("main")?.focus();
      }}
    >
      Skip to content
    </Box>
    <ScrollRestoration />
    <Navbar />
    <Container as="main" id="main" tabIndex={-1} maxW="6xl" flex={1} outline="none">
      <Suspense
        fallback={
          <Center py={24}>
            <Spinner color="accent" size="lg" />
          </Center>
        }
      >
        <Outlet />
      </Suspense>
    </Container>
    <Footer />
  </Box>
);
