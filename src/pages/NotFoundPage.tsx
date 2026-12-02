import { Button, Heading, Text, VStack } from "@chakra-ui/react";
import { Link as RouterLink } from "react-router-dom";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";

const NotFoundPage = () => {
  useDocumentTitle("Page not found");
  return (
    <VStack py={24} spacing={4} textAlign="center">
      <Heading size="3xl" color="accent">
        404
      </Heading>
      <Text fontSize="lg" color="text.muted">
        That page doesn&apos;t exist.
      </Text>
      <Button as={RouterLink} to="/" colorScheme="brand">
        Back to home
      </Button>
    </VStack>
  );
};

export default NotFoundPage;
