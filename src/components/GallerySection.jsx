import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaExpand, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import { galleryItems } from '../data/gallery';
import SectionHeading from './SectionHeading';

const CATS = [
  { key:'all', label:'All Work', emoji:'🏆' },
  { key:'home', label:'Home', emoji:'🏠' },
  { key:'office', label:'Office', emoji:'🏢' },
  { key:'vehicle', label:'Vehicle', emoji:'🚗' },
  { key:'warehouse', label:'Warehouse', emoji:'🏭' },
];

export default function GallerySection({ limit }) {
  const [filter, setFilter] = useState('all');
  const [lb, setLb] = useState(null);
  const filtered = galleryItems.filter(i => filter==='all' || i.category===filter);
  const items = limit ? filtered.slice(0, limit) : filtered;
  const prev = () => setLb(i => (i-1+items.length)%items.length);
  const next = () => setLb(i => (i+1)%items.length);

  return (
    <section style={{ padding:'80px 0', background:'#fff' }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 24px' }}>
        <SectionHeading badge="Gallery" title="Moves We're Proud Of" subtitle="Real photos from real moves. See the quality and care we bring to every relocation." />

        {/* Filters */}
        <div style={{ display:'flex', flexWrap:'wrap', justifyContent:'center', gap:8, marginTop:32, marginBottom:32 }}>
          {CATS.map(c => (
            <button key={c.key} onClick={() => setFilter(c.key)}
              style={{ display:'flex', alignItems:'center', gap:6, padding:'9px 18px', borderRadius:99, border:'none', fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:'inherit', transition:'all 0.2s',
                background: filter===c.key ? '#0F172A':'#f1f5f9',
                color: filter===c.key ? '#fff':'#475569',
                boxShadow: filter===c.key ? '0 4px 14px rgba(15,23,42,0.25)':'none',
              }}>
              {c.emoji} {c.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(220px, 1fr))', gap:16 }}>
          <AnimatePresence mode="popLayout">
            {items.map((item, idx) => (
              <motion.div key={item.id} layout initial={{ opacity:0, scale:0.9 }} animate={{ opacity:1, scale:1 }} exit={{ opacity:0, scale:0.9 }} transition={{ duration:0.25 }}
                onClick={() => setLb(idx)}
                style={{ position:'relative', aspectRatio:'1', borderRadius:16, overflow:'hidden', cursor:'pointer', background:'#e2e8f0' }}>
                <img src={item.image} alt={item.title} loading="lazy" style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.5s ease' }}
                  onMouseEnter={e => e.currentTarget.style.transform='scale(1.08)'}
                  onMouseLeave={e => e.currentTarget.style.transform='none'} />
                <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(0,0,0,0.65) 0%, transparent 55%)', opacity:0, transition:'opacity 0.3s' }}
                  onMouseEnter={e => e.currentTarget.style.opacity='1'}
                  onMouseLeave={e => e.currentTarget.style.opacity='0'} />
                <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center', justifyContent:'center', opacity:0, transition:'opacity 0.3s' }}
                  onMouseEnter={e => e.currentTarget.style.opacity='1'}
                  onMouseLeave={e => e.currentTarget.style.opacity='0'}>
                  <div style={{ width:40, height:40, borderRadius:'50%', background:'rgba(255,255,255,0.25)', backdropFilter:'blur(8px)', display:'flex', alignItems:'center', justifyContent:'center' }}>
                    <FaExpand style={{ color:'#fff', fontSize:14 }} />
                  </div>
                </div>
                <div style={{ position:'absolute', bottom:0, left:0, right:0, padding:'10px 12px', background:'linear-gradient(to top, rgba(0,0,0,0.7) 0%, transparent 100%)' }}>
                  <p style={{ color:'#fff', fontSize:11, fontWeight:600 }}>{item.title}</p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lb !== null && (
          <motion.div initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}
            style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.96)', zIndex:9999, display:'flex', alignItems:'center', justifyContent:'center', padding:16 }}
            onClick={() => setLb(null)}>
            <button onClick={() => setLb(null)} style={{ position:'absolute', top:16, right:16, width:40, height:40, borderRadius:'50%', background:'rgba(255,255,255,0.12)', border:'none', color:'#fff', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center', fontSize:16 }} aria-label="Close">
              <FaTimes />
            </button>
            <button onClick={e=>{ e.stopPropagation(); prev(); }} style={{ position:'absolute', left:12, width:44, height:44, borderRadius:'50%', background:'rgba(255,255,255,0.12)', border:'none', color:'#fff', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }} aria-label="Previous">
              <FaChevronLeft />
            </button>
            <motion.img key={lb} initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ duration:0.2 }}
              src={items[lb]?.image} alt={items[lb]?.title}
              style={{ maxWidth:'100%', maxHeight:'85vh', objectFit:'contain', borderRadius:12 }}
              onClick={e => e.stopPropagation()} />
            <button onClick={e=>{ e.stopPropagation(); next(); }} style={{ position:'absolute', right:12, width:44, height:44, borderRadius:'50%', background:'rgba(255,255,255,0.12)', border:'none', color:'#fff', cursor:'pointer', display:'flex', alignItems:'center', justifyContent:'center' }} aria-label="Next">
              <FaChevronRight />
            </button>
            <div style={{ position:'absolute', bottom:16, left:'50%', transform:'translateX(-50%)', textAlign:'center' }}>
              <p style={{ color:'rgba(255,255,255,0.75)', fontSize:13, fontWeight:500 }}>{items[lb]?.title}</p>
              <p style={{ color:'rgba(255,255,255,0.40)', fontSize:11, marginTop:2 }}>{lb+1} / {items.length}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
