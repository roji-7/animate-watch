import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Footer = () => {
  const [showCart, setShowCart] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky cart when scrolled past 100vh (approx past hero/details)
      if (window.scrollY > window.innerHeight * 1.5) {
        setShowCart(true);
      } else {
        setShowCart(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <footer style={{ backgroundColor: '#000000', padding: '6rem 5% 2rem 5%' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem', marginBottom: '4rem' }}>
          
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 800, letterSpacing: '0.15em', color: 'var(--pure-white)' }}>FASTRACK.</div>
            <p style={{ color: 'var(--brushed-silver)', marginTop: '1rem', fontFamily: 'var(--font-display)', textTransform: 'uppercase', letterSpacing: '0.2em', fontSize: '0.8rem' }}>
              Own the Movement.
            </p>
          </div>
          
          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--pure-white)' }}>EXPLORE</h4>
            <ul style={{ listStyle: 'none' }}>
              {['The Collection', 'Our Story', 'Store Locator'].map((item, i) => (
                <li key={i} style={{ marginBottom: '0.75rem' }}>
                  <a href="#" style={{ color: 'var(--brushed-silver)', fontSize: '0.9rem', transition: 'color 0.3s' }} onMouseOver={e=>e.target.style.color='var(--emerald-green)'} onMouseOut={e=>e.target.style.color='var(--brushed-silver)'}>{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: 'var(--pure-white)' }}>SIGN UP FOR DROPS</h4>
            <div style={{ display: 'flex', borderBottom: '1px solid var(--slate-grey)', paddingBottom: '0.5rem' }}>
              <input type="email" placeholder="ENTER YOUR EMAIL" style={{ flexGrow: 1, background: 'transparent', border: 'none', color: 'var(--pure-white)', outline: 'none', fontFamily: 'var(--font-primary)', fontSize: '0.9rem' }} />
              <button style={{ background: 'transparent', border: 'none', color: 'var(--emerald-green)', fontSize: '1.5rem', cursor: 'pointer' }}>→</button>
            </div>
          </div>

        </div>
        
        <div style={{ textAlign: 'center', paddingTop: '2rem', borderTop: '1px solid var(--slate-grey)', fontSize: '0.8rem', color: 'var(--slate-grey)' }}>
          &copy; 2026 Fastrack. All rights reserved.
        </div>
      </footer>

      {/* Sticky Bottom Cart using Framer Motion presence */}
      <AnimatePresence>
        {showCart && (
          <motion.div
            initial={{ y: 150, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 150, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            style={{
              position: 'fixed',
              bottom: '2rem',
              right: '2rem',
              background: 'rgba(18, 18, 18, 0.9)',
              backdropFilter: 'blur(10px)',
              border: '1px solid var(--slate-grey)',
              padding: '1rem 1.5rem',
              borderRadius: '8px',
              display: 'flex',
              alignItems: 'center',
              gap: '2rem',
              zIndex: 90,
              boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}
          >
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: 500, color: 'var(--brushed-silver)' }}>Automatics Green Dial</span>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, color: 'var(--pure-white)', fontSize: '1.2rem' }}>₹11,995.00</span>
            </div>
            <button className="btn" style={{ padding: '0.75rem 1.5rem' }}>Add to Cart</button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Footer;
