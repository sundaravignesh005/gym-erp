"use client";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

const slides = [
  { 
    title: "Excellence in Engineering Education", 
    subtitle: "Shaping future engineers through innovation, research, and industry collaboration.", 
    label: "NAAC A+ Accredited", 
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=1920&q=80", 
    alt: "Modern campus building with students" 
  },
  { 
    title: "Outstanding Placement Records", 
    subtitle: "95% placement rate with top companies like Amazon, Microsoft, Google recruiting our students.", 
    label: "95% Placement", 
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1920&q=80", 
    alt: "Students collaborating on projects" 
  },
  { 
    title: "World-Class Infrastructure", 
    subtitle: "State-of-the-art laboratories, research centers, library, and sports facilities for holistic development.", 
    label: "Modern Campus", 
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=1920&q=80", 
    alt: "Green campus with modern facilities" 
  },
  { 
    title: "Research & Innovation Hub", 
    subtitle: "₹11.88 crores in research funding from AICTE, DST, DRDO, ISRO for cutting-edge projects.", 
    label: "Research Excellence", 
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=1920&q=80", 
    alt: "Students in research laboratory" 
  },
  { 
    title: "Industry-Ready Programs", 
    subtitle: "15 UG and 7 PG programs with industry-relevant curriculum and expert faculty guidance.", 
    label: "NBA Accredited", 
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1920&q=80", 
    alt: "Students in modern classroom" 
  }
];

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const move = (step: number) => setIndex(current => (current + step + slides.length) % slides.length);
  
  useEffect(() => {
    if (paused) return;
    
    const timer = setInterval(() => {
      setIndex(current => {
        const next = (current + 1) % slides.length;
        console.log('Auto-sliding to:', next);
        return next;
      });
    }, 5500);
    
    return () => clearInterval(timer);
  }, [paused]);

  return <section 
    className="home-carousel college-hero-slider" 
    aria-roledescription="carousel" 
    aria-label="Engineering college highlights"
  >
    <AnimatePresence mode="wait" initial={false}>
      <motion.div 
        key={index} 
        className="carousel-slide" 
        initial={{ opacity: 0, scale: 1.05 }} 
        animate={{ opacity: 1, scale: 1 }} 
        exit={{ opacity: 0, scale: 0.95 }} 
        transition={{ duration: 0.8, ease: "easeInOut" }}
      >
        <Image 
          src={slides[index].image} 
          alt={slides[index].alt} 
          fill 
          priority={index === 0} 
          unoptimized 
          sizes="100vw"
          style={{ objectFit: 'cover', objectPosition: 'center' }}
        />
        <div className="carousel-overlay college-overlay" />
        <motion.div 
          className="wrap carousel-copy" 
          initial={{ y: 30, opacity: 0 }} 
          animate={{ y: 0, opacity: 1 }} 
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <motion.span 
            className="eyebrow hero-badge"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            {slides[index].label}
          </motion.span>
          <motion.h1
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {slides[index].title}
          </motion.h1>
          <motion.p
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            {slides[index].subtitle}
          </motion.p>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Link href="/admissions" className="red-button hero-cta">
              Apply for Admission <span>↗</span>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
    
    <button className="carousel-arrow previous" aria-label="Previous slide" onClick={() => move(-1)}>‹</button>
    <button className="carousel-arrow next" aria-label="Next slide" onClick={() => move(1)}>›</button>
    
    <div className="carousel-controls">
      <button 
        className="carousel-play" 
        onClick={() => setPaused(!paused)} 
        aria-label={paused ? "Play carousel" : "Pause carousel"}
      >
        {paused ? "▶" : "Ⅱ"}
      </button>
      {slides.map((slide, n) => (
        <button 
          key={n} 
          className={`carousel-dot ${n === index ? "selected" : ""}`} 
          aria-label={`Show slide ${n + 1}: ${slide.title}`} 
          aria-current={n === index} 
          onClick={() => setIndex(n)}
        />
      ))}
    </div>
  </section>;
}
