import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import AboutSection from '../components/AboutSection';
import WhyChooseUs from '../components/WhyChooseUs';
import TestimonialsSection from '../components/TestimonialsSection';

export default function About() {
  return (
    <>
      <Helmet>
        <title>About Us | Daksh Cargo Packers & Movers</title>
        <meta name="description" content="Learn about Daksh Cargo Packers & Movers — trusted movers in Bengaluru since 2013. Our story, mission and team." />
      </Helmet>

      {/* Hero */}
      <div style={{ background:'#0F172A', padding:'80px 24px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, backgroundImage:'url(https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=1400&q=70)', backgroundSize:'cover', backgroundPosition:'center', opacity:0.12 }} />
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(105deg,rgba(11,17,32,0.98) 0%,rgba(11,17,32,0.80) 100%)' }} />
        <div style={{ position:'relative', maxWidth:1280, margin:'0 auto' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14, fontSize:13, color:'#64748b' }}>
            <Link to="/" style={{ color:'#64748b', textDecoration:'none' }}>Home</Link>
            <span>/</span><span style={{ color:'#fff' }}>About Us</span>
          </div>
          <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} style={{ fontWeight:900, color:'#fff', fontSize:'clamp(2rem,4vw,3.2rem)', marginBottom:12 }}>About Daksh Cargo</motion.h1>
          <motion.p initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }} style={{ color:'#94a3b8', fontSize:16, maxWidth:520, lineHeight:1.7 }}>
            11 years of trust, 5,000+ moves, and an unwavering commitment — your belongings, delivered safely.
          </motion.p>
        </div>
      </div>

      <AboutSection />
      <WhyChooseUs />
      <TestimonialsSection />
    </>
  );
}
