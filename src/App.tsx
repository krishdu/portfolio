import { ChakraProvider } from "@chakra-ui/react";
import { MotionConfig } from "framer-motion";
import { lazy } from "react";
import { createHashRouter, Navigate, RouterProvider } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import HomePage from "@/pages/HomePage";
import { theme } from "@/theme";

// Secondary pages are code-split so the landing page loads as little JS as possible.
const ProjectsPage = lazy(() => import("@/pages/ProjectsPage"));
const ProjectDetailPage = lazy(() => import("@/pages/ProjectDetailPage"));
const BlogPage = lazy(() => import("@/pages/BlogPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage"));

const toSection = (section: string) => <Navigate to="/" replace state={{ section }} />;

/**
 * Hash routing: GitHub Pages serves static files only and has no SPA fallback,
 * so deep links like /portfolio/#/projects/examrig must live in the hash.
 */
const router = createHashRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "projects", element: <ProjectsPage /> },
      { path: "projects/:slug", element: <ProjectDetailPage /> },
      { path: "blog", element: <BlogPage /> },
      // Routes from the previous version of the site, kept so old links keep working.
      { path: "project", element: <Navigate to="/projects" replace /> },
      { path: "project/:slug", element: <ProjectDetailPage /> },
      { path: "about", element: toSection("experience") },
      { path: "story-timeline", element: toSection("experience") },
      { path: "tech-stack", element: toSection("skills") },
      { path: "github", element: <Navigate to="/projects" replace /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);

export const App = () => (
  <ChakraProvider theme={theme}>
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  </ChakraProvider>
);
