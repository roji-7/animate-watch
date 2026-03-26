import React, { useRef, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Hero = () => {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const imagesRef = useRef([]);
  const [imagesLoaded, setImagesLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  const totalFrames = 240;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const images = [];
    let isCancelled = false;

    // Based on directory inspection, the images are directly in /images/
    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      const index = i.toString().padStart(3, '0');
      img.src = `/images/ezgif-frame-${index}.png`;
      
      const onImageLoad = () => {
        if (isCancelled) return;
        loadedCount++;
        setLoadingProgress(Math.floor((loadedCount / totalFrames) * 100));
        if (loadedCount >= totalFrames) { // using >= for safety
          setImagesLoaded(true);
        }
      };

      img.onload = onImageLoad;
      img.onerror = onImageLoad; // Don't hang forever if 1 frame is missing
      
      images.push(img);
    }
    imagesRef.current = images;

    return () => {
      isCancelled = true;
    };
  }, []);

  // Draw to canvas on scroll
  useEffect(() => {
    if (!imagesLoaded || !canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Set fixed internal resolution representing the image aspect ratio
    // Assuming 1200x800 or similar high-res. We can set it to a 16:9 standard for now
    canvas.width = 1920;
    canvas.height = 1080;

    const renderFrame = (index) => {
      const img = imagesRef.current[index];
      if (img && img.complete) {
        // Calculate object-fit: cover equivalent inside canvas
        const hRatio = canvas.width / img.width;
        const vRatio = canvas.height / img.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (canvas.width - img.width * ratio) / 2;
        const centerShift_y = (canvas.height - img.height * ratio) / 2;
        
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, img.width, img.height,
                      centerShift_x, centerShift_y, img.width * ratio, img.height * ratio);
      }
    };

    // Draw frame 0 immediately
    renderFrame(0);

    const unsubscribe = scrollYProgress.onChange((latest) => {
      // Calculate current frame based on scroll progress (0 to 1)
      const frameIndex = Math.min(totalFrames - 1, Math.floor(latest * totalFrames));
      renderFrame(frameIndex);
    });

    return () => unsubscribe();
  }, [imagesLoaded, scrollYProgress]);

  // Framer Motion transforms for text overlay sequences
  
  // Sequence 1
  const t1Opacity = useTransform(scrollYProgress, [0, 0.15, 0.25, 0.3], [1, 1, 1, 0]);
  const t1Y       = useTransform(scrollYProgress, [0, 0.15, 0.3], [0, 0, -50]);
  
  // Sequence 2
  const t2Opacity = useTransform(scrollYProgress, [0.35, 0.4, 0.55, 0.6], [0, 1, 1, 0]);
  const t2Y       = useTransform(scrollYProgress, [0.35, 0.4, 0.6], [50, 0, -50]);
  
  // Sequence 3
  const t3Opacity = useTransform(scrollYProgress, [0.65, 0.7, 0.85, 0.9], [0, 1, 1, 0]);
  const t3Y       = useTransform(scrollYProgress, [0.65, 0.7, 0.9], [50, 0, -50]);

  return (
    <div ref={containerRef} style={{ height: '400vh', position: 'relative', backgroundColor: 'var(--charcoal-black)' }}>
      <div style={{ position: 'sticky', top: 0, left: 0, width: '100%', height: '100vh', overflow: 'hidden' }}>
        
        {/* Loading State Overlay */}
        {!imagesLoaded && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'var(--charcoal-black)', zIndex: 50, flexDirection: 'column' }}>
            <div style={{ color: 'var(--emerald-green)', fontFamily: 'var(--font-display)', fontSize: '2rem', marginBottom: '1rem', letterSpacing: '0.2em' }}>
              LOADING ENGINE
            </div>
            <div style={{ width: '200px', height: '2px', backgroundColor: 'var(--slate-grey)', position: 'relative' }}>
              <div style={{ width: `${loadingProgress}%`, height: '100%', backgroundColor: 'var(--emerald-green)', transition: 'width 0.1s' }} />
            </div>
          </div>
        )}

        {/* Canvas displaying the sequence */}
        <canvas 
          ref={canvasRef} 
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: imagesLoaded ? 1 : 0, transition: 'opacity 1s' }} 
        />
        
        {/* Dark subtle overlay for readable text */}
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,5,0.8), rgba(5,5,5,0.2))', pointerEvents: 'none' }} />

        <motion.div style={{ position: 'absolute', top: '15%', left: '8%', width: '100%', opacity: t1Opacity, y: t1Y, zIndex: 10 }}>
          <h2 style={{ fontSize: '1rem', letterSpacing: '0.2em', color: 'var(--emerald-green)', marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>FEATURE 01</h2>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '0.1em', color: 'var(--pure-white)', margin: 0, textShadow: '0 5px 15px rgba(0,0,0,0.8)' }}>
            MECHANICAL SOUL.
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--brushed-silver)', maxWidth: '400px', marginTop: '0.5rem', textShadow: '0 5px 15px rgba(0,0,0,0.8)' }}>
            Precision engineering meets street-ready style.
          </p>
        </motion.div>

        <motion.div style={{ position: 'absolute', bottom: '20%', right: '8%', textAlign: 'right', width: '100%', opacity: t2Opacity, y: t2Y, zIndex: 10 }}>
          <h2 style={{ fontSize: '1rem', letterSpacing: '0.2em', color: 'var(--emerald-green)', marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>FEATURE 02</h2>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '0.1em', color: 'var(--pure-white)', margin: 0, textShadow: '0 5px 15px rgba(0,0,0,0.8)' }}>
            OPEN-HEART MOVEMENT.
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--brushed-silver)', maxWidth: '400px', marginLeft: 'auto', marginTop: '0.5rem', textShadow: '0 5px 15px rgba(0,0,0,0.8)' }}>
            A rich emerald dial showcasing the beating heart. Power generated by your every motion.
          </p>
        </motion.div>

        <motion.div style={{ position: 'absolute', top: '45%', left: '8%', width: '100%', opacity: t3Opacity, y: t3Y, zIndex: 10 }}>
          <h2 style={{ fontSize: '1rem', letterSpacing: '0.2em', color: 'var(--emerald-green)', marginBottom: '0.5rem', fontFamily: 'var(--font-display)' }}>FEATURE 03</h2>
          <h1 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', letterSpacing: '0.1em', color: 'var(--pure-white)', margin: 0, textShadow: '0 5px 15px rgba(0,0,0,0.8)' }}>
            INDUSTRIAL STRENGTH.
          </h1>
          <p style={{ fontSize: '1.1rem', color: 'var(--brushed-silver)', maxWidth: '400px', marginTop: '0.5rem', textShadow: '0 5px 15px rgba(0,0,0,0.8)' }}>
            Encased in brushed silver and protected by resilient mineral glass. Built for the urban edge.
          </p>
        </motion.div>

      </div>
    </div>
  );
};

export default Hero;
