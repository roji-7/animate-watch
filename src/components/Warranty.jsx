import React from 'react';
import { motion } from 'framer-motion';

const Warranty = () => {
  return (
    <section style={{ backgroundColor: 'var(--forest-green)', padding: '6rem 5%', position: 'relative', overflow: 'hidden' }}>
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 0.1 }}
        transition={{ duration: 1.5 }}
        style={{ 
          position: 'absolute', right: '-10%', top: '-20%', width: '600px', height: '600px', 
          background: 'radial-gradient(circle, var(--emerald-green) 0%, transparent 70%)',
          zIndex: 0
        }} 
      />
      
      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}
        >
          <div style={{ marginBottom: '2rem' }}>
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="#00A859" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M9 12L11 14L15 10" stroke="#00A859" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          
          <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: 'var(--pure-white)' }}>2 YEARS OF PRECISION.</h2>
          
          <p style={{ fontSize: '1.2rem', color: 'var(--metallic-silver)', maxWidth: '600px', lineHeight: 1.6, marginBottom: '3rem' }}>
            Your time is protected. We offer a 24-month comprehensive warranty on the internal movement from the date of purchase. Built to last, guaranteed by Fastrack.
          </p>
          
          <div style={{ 
            fontFamily: 'var(--font-display)', fontSize: '0.9rem', fontWeight: 700, 
            letterSpacing: '0.2em', padding: '0.75rem 1.5rem', 
            border: '1px solid var(--emerald-green)', color: 'var(--emerald-green)', 
            borderRadius: '30px' 
          }}>
            TRUSTED GUARANTEE
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Warranty;
