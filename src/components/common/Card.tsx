import { Box, type BoxProps } from "@chakra-ui/react";

/** Bordered surface used by every card on the site. */
export const Card = (props: BoxProps) => (
  <Box
    bg="bg.surface"
    borderWidth="1px"
    borderColor="border.subtle"
    rounded="2xl"
    p={{ base: 5, md: 6 }}
    transition="box-shadow 0.2s, transform 0.2s, border-color 0.2s"
    {...props}
  />
);

/** Card styles for clickable cards. */
export const interactiveCard: BoxProps = {
  _hover: { shadow: "lg", transform: "translateY(-3px)", borderColor: "accent" },
  _focusWithin: { shadow: "lg", borderColor: "accent" },
};
