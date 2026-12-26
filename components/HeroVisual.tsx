"use client";

import React, { useState, useEffect } from "react";

const HeroVisual = () => {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setCoords({ x: x * 20, y: y * 20 });
  };

  const handleMouseLeave = () => {
    setCoords({ x: 0, y: 0 });
  };

  if (!mounted) return null;

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[320px] sm:h-[450px] lg:h-[500px] xl:h-[600px] flex items-center justify-center pointer-events-auto select-none"
    >
      {/* Subtle Green Halo behind the circular medallion */}
      <div
        className="absolute w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-primary/10 blur-[80px] transition-transform duration-500 ease-out pointer-events-none"
        style={{
          transform: `translate(${coords.x * 0.4}px, ${coords.y * 0.4}px)`,
        }}
      />

      {/* Glowing Green Accent Dots */}
      <div className="absolute top-12 right-12 w-2 h-2 rounded-full bg-primary/60 shadow-[0_0_8px_rgba(166,198,58,0.6)] animate-pulse" />
      <div className="absolute bottom-12 left-12 w-2 h-2 rounded-full bg-primary/60 shadow-[0_0_8px_rgba(166,198,58,0.6)] animate-pulse delay-500" />

      {/* The Round Medallion */}
      <div
        className="relative w-64 h-64 sm:w-80 sm:h-80 md:w-[24rem] md:h-[24rem] rounded-full bg-[#0a0a0a] border border-white/10 flex items-center justify-center shadow-[0_25px_60px_rgba(0,0,0,0.85)] overflow-hidden transition-all duration-500 ease-out"
        style={{
          transform: `perspective(1000px) rotateY(${coords.x}deg) rotateX(${-coords.y}deg) translateZ(10px)`,
        }}
      >
        {/* Topographic Background (pattern.png) masked inside the round medallion */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-[0.28] mix-blend-screen pointer-events-none transition-transform duration-500"
          style={{
            backgroundImage: "url('/images/pattern.png')",
            transform: `translate(${-coords.x * 0.1}px, ${-coords.y * 0.1}px) scale(1.15)`,
          }}
        />

        {/* Glass Reflection Overlay */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-transparent via-white/5 to-white/10 pointer-events-none" />

        {/* Logo Symbol centered */}
        <img
          src="/logo.png"
          alt="Elevate Labs Logo Mark"
          className="relative w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 object-contain drop-shadow-[0_0_20px_rgba(166,198,58,0.25)] transition-transform duration-500"
          style={{
            transform: `translate(${coords.x * 0.15}px, ${coords.y * 0.15}px) translateZ(20px)`,
          }}
        />
      </div>
    </div>
  );
};

export default HeroVisual;
