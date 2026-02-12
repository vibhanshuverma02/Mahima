"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Image from "next/image";

export default function Home() {
  const [showParents, setShowParents] = useState(false);
  const [showPressMe, setShowPressMe] = useState(false);

  return (
    <div className="relative min-h-[100dvh] overflow-hidden bg-gradient-to-br from-rose-200 via-pink-200 to-indigo-200">
      {/* Dreamy Background Orbs (smaller on mobile) */}
      <div className="absolute -top-32 -left-32 h-[300px] w-[300px] sm:h-[500px] sm:w-[500px] rounded-full bg-pink-400/40 blur-3xl animate-pulse" />
      <div className="absolute top-1/4 -right-32 h-[300px] w-[300px] sm:h-[500px] sm:w-[500px] rounded-full bg-purple-400/40 blur-3xl animate-pulse" />
      <div className="absolute bottom-0 left-1/3 h-[300px] w-[300px] sm:h-[500px] sm:w-[500px] rounded-full bg-indigo-400/40 blur-3xl animate-pulse" />

      <main className="relative z-10 flex min-h-[100dvh] flex-col items-center justify-center px-4 sm:px-6 text-center">
        {/* Hello */}
        <motion.h1
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-3 text-3xl sm:text-5xl md:text-6xl font-extrabold text-purple-800 drop-shadow-xl"
        >
          Hello Mahima !!! 🌸
        </motion.h1>

        {/* Short Special Message */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          onAnimationComplete={() => setShowPressMe(true)}
          className="mb-5 max-w-md sm:max-w-xl text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed"
        >
          You are truly special ✨  
          Your smile, kindness, and beautiful energy make every moment brighter.  
          Never forget how amazing you are 💖
        </motion.p>

        {/* Press Me Container */}
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{
            opacity: showPressMe && !showParents ? 1 : 0,
            height: showPressMe && !showParents ? "auto" : 0,
          }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
          className="overflow-hidden flex flex-col items-center"
          style={{ pointerEvents: showPressMe && !showParents ? "auto" : "none" }}
        >
          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setShowParents(true)}
            className="
              mb-4 
              rounded-full 
              bg-gradient-to-r from-pink-500 to-purple-600 
              px-6 sm:px-10 
              py-3 sm:py-4 
              text-base sm:text-lg 
              font-bold 
              text-white 
              shadow-xl 
              hover:shadow-2xl 
              transition-all
            "
          >
            Press Me 💝
          </motion.button>
        </motion.div>

        {/* Parents Message (On Click) */}
        <AnimatePresence>
          {showParents && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="mt-6 sm:mt-10 flex justify-center w-full"
            >
              <div className="relative w-[92vw] sm:w-[90vw] max-w-2xl overflow-hidden rounded-xl shadow-2xl">
                {/* Background Image */}
                <Image
                  src="/Mahima.png"
                  alt="Parents"
                  width={900}
                  height={600}
                  className="h-auto w-full object-cover"
                  priority
                />

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent" />

                {/* Text Overlay */}
                <div className="absolute inset-0 flex flex-col items-center justify-end p-4 sm:p-6 text-center">
                  <h2 className="mb-2 text-xl sm:text-3xl md:text-4xl font-bold text-pink-300 drop-shadow-lg">
                    Dear Parents 💝
                  </h2>

                  <p className="max-w-md sm:max-w-xl text-xs sm:text-sm md:text-base text-white leading-relaxed drop-shadow-md">
                    Thank you for raising such a beautiful soul.  
                    Your love, values, and care truly shine through Mahima.  
                    The world is brighter because of you 💐
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
