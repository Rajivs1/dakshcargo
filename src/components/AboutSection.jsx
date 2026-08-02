import { motion } from 'framer-motion';
import { FaCheckCircle, FaTruck, FaUsers, FaAward, FaStar, FaArrowRight } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import AnimatedCounter from './AnimatedCounter';
import SectionHeading from './SectionHeading';
import { CONTACT } from '../data/contact';

const STATS = [
  { value:5000, suffix:'+', label:'Customers',   icon:FaUsers, bg:'#2563EB' },
  { value:50,   suffix:'+', label:'Cities',       icon:FaTruck, bg:'#f97316' },
  { value:10,   suffix:'+', label:'Years',        icon:FaAward, bg:'#7c3aed' },
  { value:4.9,  suffix:'/5',label:'Rating',       icon:FaStar,  bg:'#eab308' },
];
const VALUES = ['Customer First, Always','Zero Damage Commitment','Transparent Pricing','On-Time Delivery','Eco-Friendly Practices','Continuous Improvement'];
const TIMELINE = [
  { year:'2013', title:'Founded in Bengaluru', desc:'Started with 3 trucks and a team of 8 dedicated professionals.' },
  { year:'2015', title:'Expanded to 10 Cities', desc:'Rapid growth across Karnataka and neighboring states.' },
  { year:'2018', title:'Technology Integration', desc:'Launched GPS tracking and digital booking platform.' },
  { year:'2021', title:'ISO 9001:2015 Certified', desc:'Received global quality certification — a seal of trust.' },
  { year:'2024', title:'50+ Cities · 5,000+ Moves', desc:'Pan-India presence with 200+ vehicles & 500+ team members.' },
];

export default function AboutSection() {
  return (
    <section style={{ padding:'80px 0', background:'#fff' }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 24px' }}>

        {/* Split */}
        <div style={{ display:'grid', gridTemplateColumns:'1fr', gap:56 }} className="about-grid">
          {/* Images */}
          <motion.div initial={{ opacity:0, x:-32 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:0.65 }}
            style={{ position:'relative' }}>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:14 }}>
              {[
                { src:'https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=500&q=80', alt:'Home relocation', mt:0 },
                { src:'https://images.unsplash.com/photo-1594032194509-0056023973b2?w=500&q=80', alt:'Professional packing', mt:28 },
                { src:'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=500&q=80', alt:'Interstate transport', mt:-14 },
                { src:'https://images.unsplash.com/photo-1553413077-190dd305871c?w=500&q=80', alt:'Warehouse storage', mt:14 },
              ].map((img, i) => (
                <img key={i} src={img.src} alt={img.alt} loading="lazy"
                  style={{ borderRadius:20, height:220, width:'100%', objectFit:'cover', boxShadow:'0 8px 24px rgba(0,0,0,0.10)', marginTop:img.mt }} />
              ))}
            </div>
            {/* Badge */}
            <motion.div initial={{ scale:0 }} whileInView={{ scale:1 }} viewport={{ once:true }} transition={{ type:'spring', bounce:0.5, delay:0.4 }}
              style={{ position:'absolute', bottom:-20, right:-16, background:'#2563EB', color:'#fff', borderRadius:20, padding:'16px 24px', boxShadow:'0 12px 36px rgba(37,99,235,0.45)' }}>
              <div style={{ fontSize:28, fontWeight:900, lineHeight:1 }}>10+</div>
              <div style={{ fontSize:11, color:'rgba(255,255,255,0.75)', fontWeight:600 }}>Years of Trust</div>
            </motion.div>
            {/* ISO badge */}
            <motion.div initial={{ scale:0 }} whileInView={{ scale:1 }} viewport={{ once:true }} transition={{ type:'spring', bounce:0.5, delay:0.6 }}
              style={{ position:'absolute', top:-14, left:-14, background:'#fff', border:'1px solid #f1f5f9', borderRadius:16, padding:'10px 14px', boxShadow:'0 8px 24px rgba(0,0,0,0.10)', display:'flex', alignItems:'center', gap:8 }}>
              <div style={{ width:32, height:32, borderRadius:'50%', background:'#dcfce7', display:'flex', alignItems:'center', justifyContent:'center' }}>
                <FaCheckCircle style={{ color:'#22c55e', fontSize:14 }} />
              </div>
              <div>
                <div style={{ fontWeight:700, color:'#0F172A', fontSize:12 }}>ISO 9001:2015</div>
                <div style={{ fontSize:10, color:'#94a3b8' }}>Certified Quality</div>
              </div>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div initial={{ opacity:0, x:32 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }} transition={{ duration:0.65 }}>
            <SectionHeading badge="About Us" title="Bengaluru's Most Trusted Packers & Movers" centered={false} />
            <p style={{ color:'#64748b', fontSize:15, lineHeight:1.8, margin:'20px 0' }}>
              Founded in 2013, <strong style={{ color:'#0F172A' }}>Daksh Cargo Packers &amp; Movers</strong> started from <strong style={{ color:'#0F172A' }}>{CONTACT.address1}, {CONTACT.city}</strong> and has grown into one of India's most trusted relocation brands. 5,000+ moves completed — safely, on time, every time.
            </p>

            {/* Mission / Vision */}
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:12, marginBottom:20 }}>
              {[
                { emoji:'🎯', title:'Our Mission', desc:'Safe, affordable, stress-free relocation through professional service and technology.', bg:'#eff6ff', color:'#1d4ed8' },
                { emoji:'🔭', title:'Our Vision',  desc:"India's #1 packers & movers brand by 2030 — zero-damage, on-time delivery.", bg:'#fff7ed', color:'#c2410c' },
              ].map(item => (
                <div key={item.title} style={{ background:item.bg, borderRadius:14, padding:'16px' }}>
                  <div style={{ fontSize:18, marginBottom:6 }}>{item.emoji}</div>
                  <h4 style={{ fontWeight:700, color:item.color, fontSize:13, marginBottom:4 }}>{item.title}</h4>
                  <p style={{ color:'#475569', fontSize:12, lineHeight:1.6 }}>{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Values */}
            <h4 style={{ fontWeight:700, color:'#0F172A', fontSize:12, textTransform:'uppercase', letterSpacing:'0.08em', marginBottom:10 }}>Core Values</h4>
            <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:6, marginBottom:24 }}>
              {VALUES.map(v => (
                <div key={v} style={{ display:'flex', alignItems:'center', gap:6, fontSize:13, color:'#475569' }}>
                  <FaCheckCircle style={{ color:'#22c55e', fontSize:10, flexShrink:0 }} />{v}
                </div>
              ))}
            </div>

            {/* Stats */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10, marginBottom:24 }}>
              {STATS.map(s => (
                <div key={s.label} style={{ background:s.bg, borderRadius:14, padding:'12px 8px', textAlign:'center', color:'#fff' }}>
                  <s.icon style={{ fontSize:18, marginBottom:4, opacity:0.9 }} />
                  <div style={{ fontWeight:900, fontSize:18, lineHeight:1 }}>
                    <AnimatedCounter end={s.value} suffix={s.suffix} />
                  </div>
                  <div style={{ fontSize:10, opacity:0.75, marginTop:2 }}>{s.label}</div>
                </div>
              ))}
            </div>

            <Link to="/contact" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'#0F172A', color:'#fff', fontWeight:700, fontSize:13, padding:'12px 24px', borderRadius:12, textDecoration:'none', transition:'background 0.2s, transform 0.18s' }}
              onMouseEnter={e=>{ e.currentTarget.style.background='#2563EB'; e.currentTarget.style.transform='scale(1.04)'; }}
              onMouseLeave={e=>{ e.currentTarget.style.background='#0F172A'; e.currentTarget.style.transform='scale(1)'; }}>
              Contact Us <FaArrowRight style={{ fontSize:11 }} />
            </Link>
          </motion.div>
        </div>

        {/* Timeline */}
        <div style={{ marginTop:80 }}>
          <h3 style={{ textAlign:'center', fontWeight:900, fontSize:'clamp(1.5rem,3vw,2rem)', color:'#0F172A', marginBottom:8 }}>Our Journey</h3>
          <p style={{ textAlign:'center', color:'#94a3b8', fontSize:14, marginBottom:56, maxWidth:440, margin:'0 auto 56px' }}>From a single truck to a pan-India fleet.</p>
          <div style={{ position:'relative', maxWidth:760, margin:'0 auto' }}>
            <div style={{ position:'absolute', left:'50%', top:0, bottom:0, width:2, background:'#f1f5f9', transform:'translateX(-50%)' }} className="timeline-line" />
            <div style={{ display:'flex', flexDirection:'column', gap:24 }}>
              {TIMELINE.map((item, i) => (
                <motion.div key={item.year} initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.1 }}
                  style={{ display:'flex', alignItems:'center', gap:16, flexDirection: i%2===0 ? 'row':'row-reverse' }} className="timeline-row">
                  <div style={{ flex:1 }} className={i%2===0?'tl-left':'tl-right'}>
                    <div style={{ background:'#fff', border:'1px solid #f1f5f9', borderRadius:18, padding:'18px 20px', boxShadow:'0 2px 12px rgba(0,0,0,0.04)', transition:'box-shadow 0.2s' }}
                      onMouseEnter={e=>e.currentTarget.style.boxShadow='0 8px 24px rgba(37,99,235,0.08)'}
                      onMouseLeave={e=>e.currentTarget.style.boxShadow='0 2px 12px rgba(0,0,0,0.04)'}>
                      <span style={{ display:'inline-block', background:'#2563EB', color:'#fff', fontSize:11, fontWeight:700, padding:'3px 12px', borderRadius:99, marginBottom:6 }}>{item.year}</span>
                      <h4 style={{ fontWeight:700, color:'#0F172A', marginBottom:4, fontSize:14 }}>{item.title}</h4>
                      <p style={{ color:'#94a3b8', fontSize:13, lineHeight:1.6 }}>{item.desc}</p>
                    </div>
                  </div>
                  <div style={{ zIndex:1, flexShrink:0 }} className="tl-dot">
                    <div style={{ width:14, height:14, borderRadius:'50%', background:'#2563EB', border:'3px solid #fff', boxShadow:'0 0 0 3px rgba(37,99,235,0.20)' }} />
                  </div>
                  <div style={{ flex:1 }} />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media(min-width:1024px){ .about-grid{ grid-template-columns:1fr 1fr !important; } }
        @media(max-width:767px){ .timeline-line,.tl-dot{ display:none !important; } .timeline-row{ flex-direction:column !important; } .tl-left,.tl-right{ flex:none !important; width:100% !important; } }
      `}</style>
    </section>
  );
}
