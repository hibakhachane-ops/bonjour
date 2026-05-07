import { motion } from "motion/react";

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-parisian-cream selection:bg-parisian-gold selection:text-white">
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="text-7xl md:text-9xl font-serif text-parisian-black tracking-tight italic"
      >
        Bonjour Hiba.
      </motion.h1>
    </div>
  );
}
