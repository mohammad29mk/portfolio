import React from "react";
import { motion } from "framer-motion";

/**
 * High-impact section scroll reveal
 * Gentle, relaxed, and smooth animation as user scrolls down to each section
 */
export const ScrollReveal = ({
  children,
  delay = 0,
  duration = 1.15,
  yOffset = 60,
  scale = 0.98,
  once = false,
  amount = 0.12,
  className = ""
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset, scale }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once, amount, margin: "0px 0px -40px 0px" }}
      transition={{
        duration,
        delay,
        ease: [0.16, 1, 0.3, 1]
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Stagger Container for list of cards or grids
 */
export const StaggerContainer = ({
  children,
  delay = 0,
  staggerChildren = 0.2,
  once = false,
  amount = 0.1,
  className = ""
}) => {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount, margin: "0px 0px -30px 0px" }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren,
            delayChildren: delay
          }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Stagger Item for cards within a StaggerContainer
 */
export const StaggerItem = ({
  children,
  className = "",
  yOffset = 40,
  duration = 1.05
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: yOffset, scale: 0.97 },
        show: {
          opacity: 1,
          y: 0,
          scale: 1,
          transition: { duration, ease: [0.16, 1, 0.3, 1] }
        }
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
