import { motion } from "framer-motion";

const BoxAnimation = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -50 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="w-32 h-32 bg-blue-500 rounded-full"
    />
  );
};

export default BoxAnimation;
