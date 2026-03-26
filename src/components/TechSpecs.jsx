import React from 'react';
import { motion } from 'framer-motion';

const TechSpecs = () => {
  const specs = [
    { label: "Collection", value: "Automatics" },
    { label: "Movement", value: "Japanese Automatic" },
    { label: "Case Shape", value: "Round" },
    { label: "Warranty", value: "24 Months on Movement" },
    { label: "Strap", value: "Silver Metal / Stainless Steel" }
  ];

  return (
    <section style={{ backgroundColor: 'var(--charcoal-dark)', padding: '6rem 5%' }}>
      <div style={{ maxWidth: '1000px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem', color: 'var(--pure-white)' }}>TECHNICAL SPECS</h2>
          <div style={{ height: '1px', background: 'linear-gradient(90deg, var(--emerald-green), transparent)', marginBottom: '3rem', width: '100%' }} />
          
          <p style={{ color: 'var(--brushed-silver)', fontSize: '1.1rem', lineHeight: 1.6 }}>
            Crafted for the bold. Designed to leave an impression. Explore the precise engineering that powers your time.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <tbody>
              {specs.map((spec, index) => (
                <tr key={index} style={{ borderBottom: index < specs.length - 1 ? '1px solid var(--slate-grey)' : 'none' }}>
                  <th style={{ padding: '1.5rem 0', textAlign: 'left', color: 'var(--brushed-silver)', fontWeight: 500, width: '40%' }}>
                    {spec.label}
                  </th>
                  <td style={{ padding: '1.5rem 0', textAlign: 'left', color: 'var(--pure-white)', fontWeight: 600 }}>
                    {spec.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      </div>
    </section>
  );
};

export default TechSpecs;
