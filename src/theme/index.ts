import { extendTheme, type ThemeConfig } from "@chakra-ui/react";

const config: ThemeConfig = {
  initialColorMode: "system",
  useSystemColorMode: false,
};

export const theme = extendTheme({
  config,
  fonts: {
    heading: "'Red Hat Display Variable', system-ui, sans-serif",
    body: "'Red Hat Text Variable', system-ui, sans-serif",
  },
  colors: {
    brand: {
      50: "#e6fbfa",
      100: "#c2f2ef",
      200: "#8fe5df",
      300: "#53d3cb",
      400: "#24bdb4",
      500: "#0d9f97",
      600: "#0a7f79",
      700: "#0b6561",
      800: "#0d504d",
      900: "#0d4240",
    },
  },
  semanticTokens: {
    colors: {
      "bg.canvas": { default: "gray.50", _dark: "gray.900" },
      "bg.surface": { default: "white", _dark: "gray.800" },
      "bg.nav": { default: "rgba(247, 250, 252, 0.85)", _dark: "rgba(23, 25, 35, 0.85)" },
      "border.subtle": { default: "gray.200", _dark: "whiteAlpha.200" },
      "text.body": { default: "gray.800", _dark: "whiteAlpha.900" },
      "text.muted": { default: "gray.600", _dark: "gray.400" },
      "bg.selection": { default: "brand.100", _dark: "brand.700" },
      accent: { default: "brand.600", _dark: "brand.300" },
    },
  },
  styles: {
    // Colours come from semantic tokens (CSS variables) so they always follow the active colour mode.
    global: {
      html: { scrollBehavior: "smooth", scrollPaddingTop: "5rem" },
      body: {
        bg: "bg.canvas",
        color: "text.body",
        lineHeight: "tall",
        WebkitFontSmoothing: "antialiased",
      },
      "::selection": { bg: "bg.selection" },
      "@media (prefers-reduced-motion: reduce)": {
        "*, *::before, *::after": {
          animationDuration: "0.01ms !important",
          transitionDuration: "0.01ms !important",
          scrollBehavior: "auto !important",
        },
      },
    },
  },
  components: {
    Button: {
      baseStyle: { fontWeight: 600, rounded: "lg" },
    },
    Link: {
      baseStyle: { _hover: { textDecoration: "none", color: "accent" } },
    },
    Tag: {
      baseStyle: { container: { rounded: "md", fontWeight: 500 } },
    },
    Heading: {
      baseStyle: { letterSpacing: "-0.02em" },
    },
  },
});

const TAG_COLORS: [RegExp, string][] = [
  [/llm|rag|vector|prompt|transformer|nlp|neural|machine learning|\bai\b|ai-/i, "pink"],
  [/kafka|spark|cassandra|couchbase|sqs/i, "red"],
  [/java\b|spring|vert\.x|jpa|microservice|event-driven|rest/i, "orange"],
  [/react|redux|typescript|javascript/i, "cyan"],
  [/node|express|python/i, "green"],
  [/sql|mongo|firebase|nosql/i, "purple"],
  [/docker|kubernetes|aws|azure|ci\/cd|git|jenkins/i, "blue"],
  [/html|css|ejs/i, "yellow"],
];

/** Stable colour scheme for a technology tag. */
export const tagColor = (tech: string): string =>
  TAG_COLORS.find(([pattern]) => pattern.test(tech))?.[1] ?? "gray";
