import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaPhone, FaArrowUp } from 'react-icons/fa';
import { CONTACT } from '../data/contact';

export default function FloatingButtons() {
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    const fn = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  const fabStyle = (bg, shadow) => ({
    width:52, height:52, borderRadius:'50%', background:bg, border:'none',
    display:'flex', alignItems:'center', justifyContent:'center',
    boxShadow: shadow, cursor:'pointer', transition:'transform 0.2s, box-shadow 0.2s',
    color:'#fff', textDecoration:'none',
  });

  return (
    <div style={{ position:'fixed', bottom:24, right:16, zIndex:9990, display:'flex', flexDirection:'column', gap:12, alignItems:'center' }}>
      {/* WhatsApp */}
      <motion.a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer"
        initial={{ scale:0, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ delay:0.5 }}
        style={fabStyle('#22c55e','0 4px 20px rgba(34,197,94,0.45)')}
        onMouseEnter={e=>{ e.currentTarget.style.transform='scale(1.12)'; }}
        onMouseLeave={e=>{ e.currentTarget.style.transform='scale(1)'; }}
        aria-label="Chat on WhatsApp">
        <FaWhatsapp style={{ fontSize:22 }} />
        <span style={{ position:'absolute', top:0, right:0, width:12, height:12, borderRadius:'50%', background:'#4ade80', border:'2px solid #fff', animation:'pulse 2s infinite' }} />
      </motion.a>

      {/* Call */}
      <motion.a href={`tel:${CONTACT.phone1}`}
        initial={{ scale:0, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ delay:0.65 }}
        style={fabStyle('#2563EB','0 4px 20px rgba(37,99,235,0.45)')}
        onMouseEnter={e=>e.currentTarget.style.transform='scale(1.12)'}
        onMouseLeave={e=>e.currentTarget.style.transform='scale(1)'}
        aria-label="Call us">
        <FaPhone style={{ fontSize:18 }} />
      </motion.a>

      {/* Back to top */}
      <AnimatePresence>
        {showTop && (
          <motion.button
            initial={{ scale:0, opacity:0 }} animate={{ scale:1, opacity:1 }} exit={{ scale:0, opacity:0 }}
            onClick={() => window.scrollTo({ top:0, behavior:'smooth' })}
            style={{ ...fabStyle('#0F172A','0 4px 20px rgba(15,23,42,0.30)') }}
            onMouseEnter={e=>{ e.currentTarget.style.transform='scale(1.12)'; e.currentTarget.style.background='#374151'; }}
            onMouseLeave={e=>{ e.currentTarget.style.transform='scale(1)'; e.currentTarget.style.background='#0F172A'; }}
            aria-label="Back to top">
            <FaArrowUp style={{ fontSize:16 }} />
          </motion.button>
        )}
      </AnimatePresence>

      <style>{`@keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.5} }`}</style>
    </div>
  );
}
