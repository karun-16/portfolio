"use client";

import React, { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent, motion } from "framer-motion";

const FRAME_COUNT = 144;

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);

  // Track the scroll of this container which covers the 500vh area
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Map progress to an index
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      const num = i.toString().padStart(3, "0");
      img.src = `/sequence/frame_${num}_delay-0.055s.webp`;

      img.onload = () => {
        loadedCount++;
        setImagesLoaded(loadedCount);
      };

      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  // Drawing function simulating object-fit: cover
  const drawImage = (img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const { width, height } = canvas.getBoundingClientRect();
    if (canvas.width !== width || canvas.height !== height) {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
    }

    const imgRatio = img.width / img.height;
    const canvasRatio = width / height;

    let drawWidth = width;
    let drawHeight = height;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      drawHeight = width / imgRatio;
      offsetY = (height - drawHeight) / 2;
    } else {
      drawWidth = height * imgRatio;
      offsetX = (width - drawWidth) / 2;
    }

    ctx.clearRect(0, 0, width, height);
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
  };

  useEffect(() => {
    if (images.length > 0 && images[0].complete) {
      drawImage(images[0]);
    }
  }, [imagesLoaded]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    const index = Math.round(latest);
    if (images[index] && images[index].complete) {
      drawImage(images[index]);
    }
  });

  useEffect(() => {
    const handleResize = () => {
      const index = Math.round(frameIndex.get());
      if (images[index] && images[index].complete) {
        drawImage(images[index]);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, frameIndex]);

  // Text section scroll transforms (5 stops)
  
  // Hero (0 - 5%) fades out quickly, then display none
  const opacity0 = useTransform(scrollYProgress, [0, 0.05], [1, 0]);
  const y0 = useTransform(scrollYProgress, [0, 0.05], [0, -50]);
  const display0 = useTransform(scrollYProgress, (pos) => pos > 0.05 ? "none" : "flex");

  // Sticky Name (appears after 5%)
  const stickyOpacity = useTransform(scrollYProgress, [0.05, 0.1], [0, 1]);

  // Section 1: Builder Before Anything Else (15% - 30%)
  const opacity1 = useTransform(scrollYProgress, [0.1, 0.15, 0.25, 0.3], [0, 1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0.1, 0.3], [50, -50]);

  // Section 2: From Student to Founder (35% - 50%)
  const opacity2 = useTransform(scrollYProgress, [0.3, 0.35, 0.45, 0.5], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.3, 0.5], [50, -50]);

  // Section 3: Data, Software & Innovation (55% - 70%)
  const opacity3 = useTransform(scrollYProgress, [0.5, 0.55, 0.65, 0.7], [0, 1, 1, 0]);
  const y3 = useTransform(scrollYProgress, [0.5, 0.7], [50, -50]);

  // Section 4: The Journey Has Just Begun (75% - 95%)
  const opacity4 = useTransform(scrollYProgress, [0.7, 0.75, 0.9, 0.95], [0, 1, 1, 0]);
  const y4 = useTransform(scrollYProgress, [0.7, 0.95], [50, -50]);

  return (
    <div ref={containerRef} className="relative h-[600vh] w-full bg-[#050505]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {imagesLoaded < FRAME_COUNT && (
          <div className="absolute inset-0 flex items-center justify-center z-50 bg-[#050505] text-white/50 text-sm font-mono">
            Loading sequence {Math.round((imagesLoaded / FRAME_COUNT) * 100)}%
          </div>
        )}
        <canvas
          ref={canvasRef}
          className="h-full w-full block absolute inset-0 opacity-60"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-[#050505] opacity-50 pointer-events-none" />

        {/* Text Overlays */}
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-center">
          
          {/* Sticky Name (Top Right) */}
          <motion.div
            style={{ opacity: stickyOpacity }}
            className="absolute top-24 right-6 md:top-12 md:right-12 text-right pointer-events-none z-0 hidden sm:block"
          >
            <h2 className="text-xl md:text-3xl font-extrabold tracking-tighter text-white drop-shadow-md">
              KARUNYA SARMA
            </h2>
            <p className="text-xs md:text-sm text-electric-blue font-medium mt-1 max-w-[200px] md:max-w-xs ml-auto leading-snug">
              Aspiring Data Analyst, Software Developer & Startup Founder
            </p>
          </motion.div>

          {/* Hero Section */}
          <motion.div
            style={{ opacity: opacity0, y: y0, display: display0 as any }}
            className="absolute inset-0 flex-col items-center justify-center text-center px-4 sm:px-6"
          >
            <h1 className="text-[clamp(3rem,8vw,8rem)] leading-[1.1] font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-white/80 to-white/20 drop-shadow-2xl mb-4">
              KARUNYA SARMA
            </h1>
            <p className="text-lg sm:text-xl md:text-3xl text-electric-blue font-medium tracking-wide drop-shadow-lg max-w-3xl leading-relaxed">
              Aspiring Data Analyst, Software Developer & Startup Founder
            </p>
            <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-white/60 max-w-2xl font-light px-4">
              Building products, analyzing data, and transforming ideas into scalable digital solutions.
            </p>
            
            <div className="mt-8 sm:mt-12 flex flex-col sm:flex-row gap-4 sm:gap-6 items-center pointer-events-auto">
              <a href="#projects" className="w-full sm:w-auto px-8 py-4 bg-white text-black font-semibold rounded-full hover:scale-105 transition-transform duration-300">
                View Projects
              </a>
              <a href="https://enclaveedge.netlify.app/" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-4 glass border border-electric-blue/30 text-white font-semibold rounded-full hover:bg-electric-blue/10 transition-all duration-300">
                Explore EnclaveEdge
              </a>
            </div>
          </motion.div>

          {/* Section 1 */}
          <motion.div
            style={{ opacity: opacity1, y: y1 }}
            className="absolute inset-0 flex flex-col items-start justify-center px-6 sm:px-12 md:px-24 text-left"
          >
            <p className="text-electric-blue font-mono mb-2 sm:mb-4 tracking-widest uppercase text-xs sm:text-sm">01 / The Ethos</p>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white max-w-3xl drop-shadow-2xl mb-6 sm:mb-8 leading-tight">
              A Builder Before <br/> Anything Else.
            </h2>
            <p className="text-base sm:text-xl md:text-2xl text-white/70 max-w-2xl leading-relaxed font-light">
              I believe learning happens by building. Instead of waiting for experience, I create it. From software products to startup initiatives, every project is an opportunity to learn, improve, and grow.
            </p>
          </motion.div>

          {/* Section 2 */}
          <motion.div
            style={{ opacity: opacity2, y: y2 }}
            className="absolute inset-0 flex flex-col items-end justify-center px-6 sm:px-12 md:px-24 text-right"
          >
            <p className="text-cyan font-mono mb-2 sm:mb-4 tracking-widest uppercase text-xs sm:text-sm">02 / The Genesis</p>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white max-w-3xl drop-shadow-2xl mb-6 sm:mb-8 leading-tight">
              From Student <br/> to Founder.
            </h2>
            <p className="text-base sm:text-xl md:text-2xl text-white/70 max-w-2xl leading-relaxed font-light ml-auto">
              While pursuing Computer Science Engineering at Mohan Babu University, I founded EnclaveEdge to transform ideas into real products. My goal is to combine technology, creativity, and business thinking to build solutions that matter.
            </p>
          </motion.div>

          {/* Section 3 */}
          <motion.div
            style={{ opacity: opacity3, y: y3 }}
            className="absolute inset-0 flex flex-col items-start justify-center px-6 sm:px-12 md:px-24 text-left"
          >
            <p className="text-orange-glow font-mono mb-2 sm:mb-4 tracking-widest uppercase text-xs sm:text-sm">03 / The Focus</p>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white max-w-3xl drop-shadow-2xl mb-6 sm:mb-8 leading-tight">
              Data, Software <br/> & Innovation.
            </h2>
            <p className="text-base sm:text-xl md:text-2xl text-white/70 max-w-2xl leading-relaxed font-light">
              My interests lie at the intersection of data analytics, software development, artificial intelligence, automation, and entrepreneurship. I enjoy transforming complex challenges into simple, scalable solutions.
            </p>
          </motion.div>

          {/* Section 4 */}
          <motion.div
            style={{ opacity: opacity4, y: y4 }}
            className="absolute inset-0 flex flex-col items-end justify-center px-6 sm:px-12 md:px-24 text-right"
          >
            <p className="text-white/50 font-mono mb-2 sm:mb-4 tracking-widest uppercase text-xs sm:text-sm">04 / The Future</p>
            <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold tracking-tight text-white max-w-3xl drop-shadow-2xl mb-6 sm:mb-8 leading-tight">
              The Journey Has <br/> Just Begun.
            </h2>
            <p className="text-base sm:text-xl md:text-2xl text-white/70 max-w-2xl leading-relaxed font-light ml-auto">
              Every project I launch teaches me something new. Every challenge improves my skills. Every line of code brings me closer to the future I want to build.
            </p>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
