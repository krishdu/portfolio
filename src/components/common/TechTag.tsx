import { Tag, Wrap, WrapItem, type TagProps } from "@chakra-ui/react";
import { tagColor } from "@/theme";

export const TechTag = ({ children, ...props }: TagProps & { children: string }) => (
  <Tag size="sm" variant="subtle" colorScheme={tagColor(children)} {...props}>
    {children}
  </Tag>
);

export const TechTags = ({ items, size = "sm" }: { items: string[]; size?: TagProps["size"] }) => (
  <Wrap spacing={2} as="ul" listStyleType="none" aria-label="Technologies">
    {items.map((t) => (
      <WrapItem key={t} as="li">
        <TechTag size={size}>{t}</TechTag>
      </WrapItem>
    ))}
  </Wrap>
);
