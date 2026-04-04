/* eslint-disable @next/next/no-img-element */
"use client";
import { motion } from "framer-motion";

const LoadingComponent = () => {
  return (
    <div className="fixed inset-0 z-9999 flex items-center justify-center bg-layer-gradient">
      <div className="flex flex-col items-center justify-center">
        {/* Pulse effect */}
        <motion.div
          className="relative size-40"
          initial={{ opacity: 0.3, scale: 0.98 }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [0.98, 1, 0.98],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <img
            src="/logo.png"
            alt="Elite Perfumes Logo"
            className="object-contain w-full h-full filter brightness-110"
          />

          {/* Glow effect */}
          <motion.div
            className="absolute inset-0 bg-primary/10 blur-3xl rounded-full -z-10"
            animate={{ opacity: [0, 0.5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </div>
  );
};

export default LoadingComponent;
