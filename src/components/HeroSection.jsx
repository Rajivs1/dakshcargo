import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaTruck, FaShieldAlt, FaCheckCircle, FaPhone, FaStar } from 'react-icons/fa';
import { MdLocationOn, MdSwapHoriz } from 'react-icons/md';
import AnimatedCounter from './AnimatedCounter';

// Local hero images uploaded by user
import heroImg1 from '../assets/images/ChatGPT Image Aug 2, 2026, 11_06_05 AM.png';
import heroImg2 from '../assets/images/ChatGPT Image Aug 2, 2026, 11_18_00 AM.png';

const SLIDES = [heroImg1, heroImg2, heroImg1];
const STATS  = [
  { value:5000, suffix:'+',  label:'Happy Customers', icon:'😊' },
  { value:50,   suffix:'+',  label:'Cities Covered',  icon:'🏙️' },
  { value:10,   suffix:'+',  label:'Years of Trust',  icon:'🏆' },
  { value:24,   suffix:'/7', label:'Support',         icon:'🎧' },
];
const BADGES = ['GPS Tracked','Fully Insured','Certified Staff','Zero Damage'];

export default function HeroSection() {
  const [slide, setSlide] = useState(0);
  const [from,  setFrom]  = useState('');
  const [to,    setTo]    = useState('');

  useEffect(() => {
    const t = setInterval(() => setSlide(p => (p + 1) % SLIDES.length), 5500);
    return () => clearInterval(t);
  }, []);

  return (
    <section style={{ position:'relative', minHeight:'100vh', display:'flex', flexDirection:'column', justifyContent:'center', overflow:'hidden' }}>

      {/* ── Backgrounds ── */}
      {SLIDES.map((src, i) => (
        <div key={i} style={{
          position:'absolute', inset:0,
          backgroundImage:`url(${src})`,
          backgroundSize:'cover', backgroundPosition:'center top',
          opacity: i === slide ? 1 : 0,
          transition:'opacity 1.2s ease',
        }} />
      ))}

      {/* ── Overlay ── */}
      <div style={{
        position:'absolute', inset:0,
        background:'linear-gradient(105deg, rgba(11,17,32,0.97) 0%, rgba(11,17,32,0.88) 38%, rgba(11,17,32,0.55) 65%, rgba(11,17,32,0.18) 100%)',
      }} />
      <div style={{
        position:'absolute', inset:0,
        background:'linear-gradient(to top, rgba(11,17,32,0.70) 0%, transparent 55%)',
      }} />

      {/* ── Content ── */}
      <div style={{ position:'relative', zIndex:10, maxWidth:1280, margin:'0 auto', padding:'80px 24px 96px', width:'100%' }}>
        <div style={{ maxWidth:620 }}>

          {/* Trust pill */}
          <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:0.55}}
            style={{
              display:'inline-flex', alignItems:'center', gap:8,
              background:'rgba(255,255,255,0.11)', backdropFilter:'blur(14px)',
              border:'1px solid rgba(255,255,255,0.20)', borderRadius:99,
              padding:'8px 18px', marginBottom:24,
            }}>
            <FaShieldAlt style={{color:'#f97316', fontSize:11, flexShrink:0}} />
            <span style={{color:'rgba(255,255,255,0.88)', fontSize:12, fontWeight:600, letterSpacing:'0.02em'}}>
              ISO Certified · Trusted Since 2013
            </span>
            <span style={{width:8, height:8, borderRadius:'50%', background:'#4ade80', boxShadow:'0 0 6px #4ade80', flexShrink:0}} />
          </motion.div>

          {/* Headline */}
          <motion.h1 initial={{opacity:0,y:28}} animate={{opacity:1,y:0}} transition={{duration:0.65,delay:0.1}}
            style={{
              fontWeight:900, color:'#fff', lineHeight:1.08, letterSpacing:'-0.02em',
              marginBottom:20,
              fontSize:'clamp(2.1rem, 4.5vw, 3.6rem)',
            }}>
            Safe &amp;{' '}
            <span style={{color:'#f97316'}}>Reliable</span>
            <br />
            Packers &amp; Movers
            <br />
            <span style={{
              background:'linear-gradient(135deg,#60a5fa,#93c5fd)',
              WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
              backgroundClip:'text',
            }}>Across India</span>
          </motion.h1>

          {/* Sub */}
          <motion.p initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:0.55,delay:0.22}}
            style={{color:'#94a3b8', fontSize:16, lineHeight:1.7, marginBottom:20, maxWidth:500}}>
            Professional Home Shifting, Office Relocation, Car Transport &amp; Warehouse Services.
            5,000+ moves completed. Zero damage guarantee.
          </motion.p>

          {/* Stars */}
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.3}}
            style={{display:'flex', alignItems:'center', gap:8, marginBottom:24}}>
            <div style={{display:'flex', gap:2}}>
              {[1,2,3,4,5].map(i=>(
                <FaStar key={i} style={{color:'#fbbf24', fontSize:12}} />
              ))}
            </div>
            <span style={{color:'#fff', fontWeight:700, fontSize:13}}>4.9/5</span>
            <span style={{color:'#64748b', fontSize:12}}>· 2,400+ Google reviews</span>
          </motion.div>

          {/* Search bar */}
          <motion.div initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:0.55,delay:0.36}}
            style={{
              background:'rgba(255,255,255,0.10)', backdropFilter:'blur(16px)',
              border:'1px solid rgba(255,255,255,0.20)', borderRadius:18,
              padding:8, display:'flex', gap:8, marginBottom:24,
              maxWidth:560, boxShadow:'0 20px 60px rgba(0,0,0,0.32)',
              flexWrap:'wrap',
            }}>
            {/* From */}
            <div style={{
              display:'flex', alignItems:'center', gap:8, flex:'1 1 130px',
              background:'rgba(255,255,255,0.10)', borderRadius:12, padding:'10px 14px',
            }}>
              <MdLocationOn style={{color:'#60a5fa', fontSize:18, flexShrink:0}} />
              <input value={from} onChange={e=>setFrom(e.target.value)}
                placeholder="Pickup City"
                style={{background:'transparent', border:'none', outline:'none', color:'#fff', fontSize:14, fontWeight:500, width:'100%', fontFamily:'inherit'}}
                aria-label="Pickup city" />
            </div>
            {/* Swap */}
            <button onClick={()=>{setFrom(to); setTo(from);}}
              style={{
                width:36, height:36, borderRadius:'50%', border:'none',
                background:'rgba(255,255,255,0.12)', color:'#fff', fontSize:18,
                display:'flex', alignItems:'center', justifyContent:'center',
                cursor:'pointer', alignSelf:'center', flexShrink:0, transition:'background 0.2s',
              }}
              onMouseEnter={e=>e.currentTarget.style.background='#f97316'}
              onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.12)'}
              aria-label="Swap cities">
              <MdSwapHoriz />
            </button>
            {/* To */}
            <div style={{
              display:'flex', alignItems:'center', gap:8, flex:'1 1 130px',
              background:'rgba(255,255,255,0.10)', borderRadius:12, padding:'10px 14px',
            }}>
              <MdLocationOn style={{color:'#fb923c', fontSize:18, flexShrink:0}} />
              <input value={to} onChange={e=>setTo(e.target.value)}
                placeholder="Drop City"
                style={{background:'transparent', border:'none', outline:'none', color:'#fff', fontSize:14, fontWeight:500, width:'100%', fontFamily:'inherit'}}
                aria-label="Drop city" />
            </div>
            {/* CTA */}
            <Link to="/quote" style={{
              display:'flex', alignItems:'center', gap:6,
              background:'#f97316', color:'#fff', fontWeight:700, fontSize:14,
              padding:'10px 20px', borderRadius:12, whiteSpace:'nowrap', flexShrink:0,
              boxShadow:'0 6px 20px rgba(249,115,22,0.40)', transition:'background 0.2s',
            }}
            onMouseEnter={e=>e.currentTarget.style.background='#ea6c07'}
            onMouseLeave={e=>e.currentTarget.style.background='#f97316'}>
              Get Quote <FaArrowRight style={{fontSize:11}} />
            </Link>
          </motion.div>

          {/* CTA buttons */}
          <motion.div initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:0.55,delay:0.48}}
            style={{display:'flex', flexWrap:'wrap', gap:12, marginBottom:28}}>
            <Link to="/book-now" style={{
              display:'inline-flex', alignItems:'center', gap:8,
              background:'#2563EB', color:'#fff', fontWeight:700, fontSize:14,
              padding:'13px 28px', borderRadius:12, boxShadow:'0 8px 24px rgba(37,99,235,0.42)',
              transition:'background 0.2s, transform 0.18s',
            }}
            onMouseEnter={e=>{ e.currentTarget.style.background='#1d4ed8'; e.currentTarget.style.transform='scale(1.04)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.background='#2563EB'; e.currentTarget.style.transform='scale(1)'; }}>
              <FaTruck style={{fontSize:13}} /> Book Your Move
            </Link>
            <a href="tel:+919876543210" style={{
              display:'inline-flex', alignItems:'center', gap:8,
              background:'rgba(255,255,255,0.10)', backdropFilter:'blur(10px)',
              border:'1px solid rgba(255,255,255,0.22)',
              color:'#fff', fontWeight:700, fontSize:14,
              padding:'13px 28px', borderRadius:12, transition:'background 0.2s',
            }}
            onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.18)'}
            onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.10)'}>
              <FaPhone style={{color:'#4ade80', fontSize:13}} /> Free Callback
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div initial={{opacity:0}} animate={{opacity:1}} transition={{delay:0.62}}
            style={{display:'flex', flexWrap:'wrap', gap:8}}>
            {BADGES.map(b => (
              <span key={b} style={{
                display:'inline-flex', alignItems:'center', gap:6, fontSize:12,
                color:'rgba(255,255,255,0.72)', background:'rgba(255,255,255,0.07)',
                border:'1px solid rgba(255,255,255,0.14)', borderRadius:99, padding:'6px 12px',
              }}>
                <FaCheckCircle style={{color:'#4ade80', fontSize:9}} />{b}
              </span>
            ))}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div initial={{opacity:0,y:36}} animate={{opacity:1,y:0}} transition={{duration:0.7,delay:0.75}}
          style={{
            marginTop:56,
            display:'grid', gridTemplateColumns:'repeat(2,1fr)', gap:12, maxWidth:520,
          }}>
          {STATS.map(s => (
            <div key={s.label} style={{
              background:'rgba(255,255,255,0.08)', backdropFilter:'blur(12px)',
              border:'1px solid rgba(255,255,255,0.14)', borderRadius:16,
              padding:'20px 16px', textAlign:'center',
              transition:'transform 0.22s ease',
              cursor:'default',
            }}
            onMouseEnter={e=>e.currentTarget.style.transform='translateY(-4px) scale(1.03)'}
            onMouseLeave={e=>e.currentTarget.style.transform='none'}>
              <div style={{fontSize:24, marginBottom:4}}>{s.icon}</div>
              <div style={{fontSize:28, fontWeight:900, color:'#fff', letterSpacing:'-0.02em'}}>
                <AnimatedCounter end={s.value} suffix={s.suffix} />
              </div>
              <div style={{fontSize:11, color:'#94a3b8', fontWeight:600, marginTop:2}}>{s.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Slide dots */}
      <div style={{position:'absolute', bottom:28, left:'50%', transform:'translateX(-50%)', zIndex:20, display:'flex', gap:6}}>
        {SLIDES.map((_,i) => (
          <button key={i} onClick={()=>setSlide(i)}
            style={{
              height:4, borderRadius:99, border:'none', cursor:'pointer',
              background: i===slide ? '#f97316' : 'rgba(255,255,255,0.30)',
              width: i===slide ? 32 : 8,
              transition:'all 0.3s ease',
            }}
            aria-label={`Go to slide ${i+1}`} />
        ))}
      </div>

      {/* @media sm — 4 column stats */}
      <style>{`
        @media (min-width: 640px) {
          .hero-stats-grid { grid-template-columns: repeat(4, 1fr) !important; max-width: 640px !important; }
        }
      `}</style>
    </section>
  );
}
