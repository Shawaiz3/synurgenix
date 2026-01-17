"use client";

import { whyUs } from "@/utils/constants";
import Card from "./card";
import { motion } from "motion/react";

const CardList = () => {
  return (
    <motion.div
      className="grid grid-cols-1 md:grid-cols-2 gap-y-8 gap-x-4"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.15
          }
        }
      }}
    >
      {whyUs.map((item, index) => (
        <motion.div
          key={item.title}
          variants={{
            hidden: { opacity: 0, y: 30 },
            visible: { opacity: 1, y: 0 }
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <Card title={item.title} description={item.desc} />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default CardList;
