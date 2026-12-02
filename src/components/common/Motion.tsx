import { Box, type BoxProps } from "@chakra-ui/react";
import { motion, type HTMLMotionProps } from "framer-motion";

type Merge<P, T> = Omit<P, keyof T> & T;

/** A Chakra `Box` that also accepts framer-motion props. */
export type MotionBoxProps = Merge<BoxProps, HTMLMotionProps<"div">>;
export const MotionBox = motion.create(Box) as React.FC<MotionBoxProps>;

/** Fade-and-rise into view once, when scrolled to. Respects reduced-motion via framer defaults. */
export const Reveal = ({ delay = 0, ...props }: MotionBoxProps & { delay?: number }) => (
  <MotionBox
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.5, ease: "easeOut", delay }}
    {...props}
  />
);
