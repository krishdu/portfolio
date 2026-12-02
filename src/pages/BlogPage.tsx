import { Button, Heading, LinkBox, LinkOverlay, Skeleton, Stack, Text } from "@chakra-ui/react";
import { FaMedium } from "react-icons/fa";
import { Card, interactiveCard } from "@/components/common/Card";
import { ExternalLink } from "@/components/common/ExternalLink";
import { Reveal } from "@/components/common/Motion";
import { Section } from "@/components/common/Section";
import { TechTags } from "@/components/common/TechTag";
import { site } from "@/config/site";
import { useDocumentTitle } from "@/hooks/useDocumentTitle";
import { useMediumPosts } from "@/hooks/useMediumPosts";

const mediumProfile = `https://medium.com/@${site.mediumHandle}`;
const dateFmt = new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" });
const formatDate = (s: string) => {
  const d = new Date(s.replace(" ", "T"));
  return Number.isNaN(d.getTime()) ? "" : dateFmt.format(d);
};

const BlogPage = () => {
  useDocumentTitle("Writing");
  const state = useMediumPosts(site.mediumHandle);

  return (
    <Section id="writing" eyebrow="Writing" title="Articles" subtitle="Notes on what I learn while building software.">
      <Stack spacing={4}>
        {state.status === "loading" &&
          Array.from({ length: 3 }, (_, i) => <Skeleton key={i} h="96px" rounded="2xl" />)}

        {state.status === "error" && (
          <Card textAlign="center">
            <Text mb={4}>Couldn&apos;t load articles right now.</Text>
            <Button as={ExternalLink} href={mediumProfile} leftIcon={<FaMedium />}>
              Read on Medium
            </Button>
          </Card>
        )}

        {state.status === "success" && state.posts.length === 0 && (
          <Text color="text.muted">No articles published yet.</Text>
        )}

        {state.status === "success" &&
          state.posts.map((post, i) => (
            <Reveal key={post.link} delay={i * 0.04}>
              <Card as={LinkBox} {...interactiveCard}>
                <Text fontSize="sm" color="text.muted" mb={1}>
                  {formatDate(post.pubDate)}
                </Text>
                <Heading as="h3" size="md" mb={3}>
                  <LinkOverlay href={post.link} isExternal rel="noopener noreferrer">
                    {post.title}
                  </LinkOverlay>
                </Heading>
                {post.categories.length > 0 && <TechTags items={post.categories} />}
              </Card>
            </Reveal>
          ))}

        {state.status === "success" && state.posts.length > 0 && (
          <Button as={ExternalLink} href={mediumProfile} variant="ghost" leftIcon={<FaMedium />} alignSelf="center">
            More on Medium
          </Button>
        )}
      </Stack>
    </Section>
  );
};

export default BlogPage;
