"use client";

import { news } from "@/utils/constants";
import NewsCard from "./news-card";
import { motion } from "motion/react";

const NewsList = () => {
  return (
    <motion.div
      className="flex flex-col md:flex-row justify-center flex-wrap gap-10"
      role="list"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.1 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.2
          }
        }
      }}
    >
      {news.map((item) => (
        <motion.div
          key={item.title}
          variants={{
            hidden: { opacity: 0, y: 40, scale: 0.95 },
            visible: { opacity: 1, y: 0, scale: 1 }
          }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          <NewsCard
            date={item.date}
            description={item.desc}
            image={item.icon}
            title={item.title}
          />
        </motion.div>
      ))}
    </motion.div>
  );
};

export default NewsList;
