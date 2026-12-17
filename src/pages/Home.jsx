import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <h1 className="text-3xl font-bold flex items-center gap-2">

        Add All page links on this page <ArrowRight color="grey" />
      </h1>
    </motion.div>
  );
}
