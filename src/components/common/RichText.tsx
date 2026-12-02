import { Fragment } from "react";
import { Text } from "@chakra-ui/react";

/** Renders a string with **bold** segments — just enough markup for data-file highlights. */
export const RichText = ({ children }: { children: string }) => (
  <>
    {children.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
      part.startsWith("**") && part.endsWith("**") ? (
        <Text as="strong" key={i} fontWeight={700} color="chakra-body-text">
          {part.slice(2, -2)}
        </Text>
      ) : (
        <Fragment key={i}>{part}</Fragment>
      ),
    )}
  </>
);
