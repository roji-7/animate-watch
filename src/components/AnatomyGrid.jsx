import React from 'react';
import { motion } from 'framer-motion';

const anatomyData = [
  {
    title: "Automatic Function",
    desc: "Battery-free. Powered implicitly by your everyday motion.",
    image: null,
    icon: "⚙️"
  },
  {
    title: "Emerald Core",
    desc: "Rich green dial with a bold open-heart window showcasing the intricate movement.",
    image: "/assets/feature_dial.png",
    icon: null
  },
  {
    title: "Industrial Build",
    desc: "High-durability silver metal strap secured with a premium push-button clasp.",
    image: "/assets/feature_strap.png",
    icon: null
  },
  {
    title: "Resilient Glass",
    desc: "Tough Mineral Glass engineered for uncompromising everyday scratch resistance.",
    image: null,
    icon: "💎"
  }
];

const AnatomyGrid = () => {
  return (
    <section style={{ padding: '8rem 5%', backgroundColor: 'var(--charcoal-black)' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        style={{ marginBottom: '4rem' }}
      >
        <h2 style={{ fontSize: '3rem' }}>THE ANATOMY</h2>
        <div style={{ height: '1px', background: 'linear-gradient(90deg, var(--emerald-green), transparent)', marginTop: '1rem', width: '50%' }} />
      </motion.div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        {anatomyData.map((item, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, delay: i * 0.2, ease: [0.16, 1, 0.3, 1] }}
            style={{
              backgroundColor: 'var(--charcoal-dark)',
              border: '1px solid var(--slate-grey)',
              minHeight: '400px',
              display: 'flex',
              flexDirection: 'column',
              position: 'relative',
              overflow: 'hidden'
            }}
          >
            {item.image ? (
              <motion.div 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.6 }}
                style={{ position: 'absolute', inset: 0 }}
              >
                <img src={item.image} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(5,5,5,1) 0%, transparent 100%)' }} />
              </motion.div>
            ) : (
              <div style={{ fontSize: '4rem', padding: '2rem', color: 'var(--emerald-green)' }}>{item.icon}</div>
            )}
            
            <div style={{ mt: 'auto', padding: '2rem', marginTop: 'auto', zIndex: 10, position: 'relative' }}>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{item.title}</h3>
              <p style={{ color: 'var(--brushed-silver)', lineHeight: 1.6 }}>{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AnatomyGrid;
