import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const DetailsPrice = () => {
  const { scrollYProgress } = useScroll();
  // We can use scroll tracking if we want, but `whileInView` is often cleaner for standalone sections
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'var(--charcoal-dark)',
      padding: '4rem 2rem',
      position: 'relative'
    }}>
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: false, amount: 0.2 }}
        style={{ textAlign: 'center', maxWidth: '800px' }}
      >
        <motion.h2 variants={itemVariants} style={{ fontSize: '2rem', color: 'var(--brushed-silver)', marginBottom: '1rem', letterSpacing: '0.2em' }}>
          THE FASTRACK AUTOMATICS GREEN DIAL
        </motion.h2>
        
        <motion.p variants={itemVariants} style={{ fontSize: '1.5rem', lineHeight: 1.6, marginBottom: '4rem', color: 'var(--metallic-silver)' }}>
          Precision engineering meets street-ready style. It's more than a watch. It's a statement. 
          Powered implicitly by your everyday motion, battery-free forever.
        </motion.p>
        
        <motion.div variants={itemVariants}>
          <div style={{ fontSize: '1.2rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--brushed-silver)', marginBottom: '0.5rem' }}>
            Own the Movement
          </div>
          <div style={{ fontSize: '4rem', fontFamily: 'var(--font-display)', fontWeight: 800, color: 'var(--emerald-green)', marginBottom: '3rem' }}>
            ₹11,995.00
          </div>
          
          <button className="btn" style={{ padding: '1.25rem 3rem', fontSize: '1.2rem' }}>
            Add to Checkout
          </button>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default DetailsPrice;
