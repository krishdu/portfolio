import { forwardRef, Link, type LinkProps } from "@chakra-ui/react";

/**
 * Opens in a new tab safely (no window.opener access, no referrer leak to third parties).
 * Forwards its ref so it can be used as `as={ExternalLink}` on Button / IconButton.
 */
export const ExternalLink = forwardRef<LinkProps, "a">((props, ref) => (
  <Link ref={ref} isExternal rel="noopener noreferrer" {...props} />
));
