import { AspectRatio, Box, Image, Skeleton } from "@chakra-ui/react";
import { useState } from "react";

/** Animated project demo with a skeleton while the (large) file downloads. */
export const ProjectDemo = ({ src, title }: { src: string; title: string }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <Box rounded="2xl" overflow="hidden" borderWidth="1px" borderColor="border.subtle" bg="bg.surface" shadow="md">
      <AspectRatio ratio={16 / 9}>
        <Skeleton isLoaded={loaded} fadeDuration={0.3}>
          <Image
            src={src}
            alt={`Screen recording of ${title}`}
            objectFit="contain"
            w="100%"
            h="100%"
            decoding="async"
            onLoad={() => setLoaded(true)}
          />
        </Skeleton>
      </AspectRatio>
    </Box>
  );
};
