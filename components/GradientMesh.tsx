
import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const GradientMesh: React.FC = () => {
  const { scrollYProgress } = useScroll();

  // Define unique parallax offsets for each blob
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 500]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, -600]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, 200]);

  return (
    <div className="gradient-mesh-bg">
      {/* Blob 1: Slow upward parallax */}
      <motion.div 
        style={{ y: y1 }}
        animate={{
          x: [0, 200, -100, 0],
          rotate: [0, 45, -45, 0]
        }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="blob w-[600px] h-[600px] bg-indigo-600 top-[-10%] left-[-10%]" 
      />
      
      {/* Blob 2: Fast downward parallax */}
      <motion.div 
        style={{ y: y2 }}
        animate={{
          x: [0, -250, 150, 0],
          scale: [1, 1.2, 0.9, 1]
        }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="blob w-[700px] h-[700px] bg-pink-600 bottom-[-20%] right-[-10%]" 
      />
      
      {/* Blob 3: Fastest upward parallax */}
      <motion.div 
        style={{ y: y3 }}
        animate={{
          x: [0, 150, -200, 0],
          rotate: [0, -90, 90, 0]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="blob w-[500px] h-[500px] bg-teal-500 top-[20%] right-[10%]" 
      />
      
      {/* Blob 4: Subtle downward parallax */}
      <motion.div 
        style={{ y: y4 }}
        animate={{
          x: [0, -100, 100, 0],
          scale: [1, 0.8, 1.1, 1]
        }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
        className="blob w-[400px] h-[400px] bg-orange-500 bottom-[10%] left-[20%]" 
      />
    </div>
  );
};

export default GradientMesh;
