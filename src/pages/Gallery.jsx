import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import GallerySection from '../components/GallerySection';

export default function Gallery() {
  return (
    <>
      <Helmet>
        <title>Gallery | Daksh Cargo Packers & Movers</title>
        <meta name="description" content="View our gallery of successful relocations, office moves and vehicle transport across India." />
      </Helmet>
      <div style={{ background:'#0F172A', padding:'80px 24px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, backgroundImage:'url(https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=1400&q=70)', backgroundSize:'cover', backgroundPosition:'center', opacity:0.10 }} />
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(105deg,rgba(11,17,32,0.97) 0%,rgba(11,17,32,0.80) 100%)' }} />
        <div style={{ position:'relative', maxWidth:1280, margin:'0 auto' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14, fontSize:13, color:'#64748b' }}>
            <Link to="/" style={{ color:'#64748b', textDecoration:'none' }}>Home</Link>
            <span>/</span><span style={{ color:'#fff' }}>Gallery</span>
          </div>
          <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} style={{ fontWeight:900, color:'#fff', fontSize:'clamp(2rem,4vw,3.2rem)', marginBottom:10 }}>Our Gallery</motion.h1>
          <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.1 }} style={{ color:'#94a3b8', fontSize:16 }}>Real photos from real moves. Quality you can see.</motion.p>
        </div>
      </div>
      <GallerySection />
    </>
  );
}
