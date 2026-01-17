"use client";

import { servicesCard } from "@/utils/constants";
import SolutionCard from "./solution-card";
import { motion } from "motion/react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const SolutionsList = () => {
  return (
    <motion.div
      className="flex justify-center gap-6 flex-wrap"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
    >
      {servicesCard.map((item) => (
        <motion.div key={item.title} variants={itemVariants}>
          <SolutionCard
            title={item.title}
            icon={item.icon}
            description={item.desc}
          />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default SolutionsList;
