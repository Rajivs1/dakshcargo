import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCheckCircle, FaPhone } from 'react-icons/fa';
import { services } from '../data/services';
import { CONTACT } from '../data/contact';

const S = {
  wrap:  { padding:'80px 0', background:'#F8FAFC' },
  grid:  { display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:24 },
  card:  { background:'#fff', borderRadius:20, overflow:'hidden', border:'1px solid #f1f5f9', boxShadow:'0 2px 12px rgba(0,0,0,0.05)', display:'flex', flexDirection:'column', transition:'transform 0.28s ease, box-shadow 0.28s ease' },
  imgWrap:{ position:'relative', height:192, overflow:'hidden', background:'#e2e8f0' },
  imgOv: { position:'absolute', inset:0, background:'linear-gradient(to top, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.08) 60%, transparent 100%)' },
};

function ServiceCard({ s, i }) {
  return (
    <motion.div
      initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }}
      transition={{ duration:0.45, delay:i*0.07 }} viewport={{ once:true }}
      style={S.card}
      onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-8px)'; e.currentTarget.style.boxShadow='0 24px 56px rgba(37,99,235,0.13)'; }}
      onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 2px 12px rgba(0,0,0,0.05)'; }}
    >
      {/* Image */}
      <div style={S.imgWrap}>
        <img src={s.image} alt={s.title} loading="lazy"
          style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.5s ease' }}
          onMouseEnter={e=>e.currentTarget.style.transform='scale(1.08)'}
          onMouseLeave={e=>e.currentTarget.style.transform='none'} />
        <div style={S.imgOv} />
        {s.badge && (
          <span style={{ position:'absolute', top:12, right:12, background:'#f97316', color:'#fff', fontSize:10, fontWeight:700, padding:'4px 10px', borderRadius:99, textTransform:'uppercase', letterSpacing:'0.06em' }}>
            {s.badge}
          </span>
        )}
        {/* icon + title pill */}
        <div style={{ position:'absolute', bottom:12, left:12, display:'flex', alignItems:'center', gap:8, background:'rgba(0,0,0,0.45)', backdropFilter:'blur(8px)', border:'1px solid rgba(255,255,255,0.18)', borderRadius:99, padding:'5px 12px' }}>
          <span style={{ fontSize:16 }}>{s.icon}</span>
          <span style={{ color:'#fff', fontSize:11, fontWeight:600 }}>{s.title}</span>
        </div>
      </div>

      {/* Body */}
      <div style={{ padding:'20px', display:'flex', flexDirection:'column', flex:1 }}>
        <p style={{ color:'#64748b', fontSize:13, lineHeight:1.65, marginBottom:14, flex:1, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>
          {s.shortDesc}
        </p>

        {/* Features */}
        <ul style={{ listStyle:'none', marginBottom:14 }}>
          {s.features.slice(0,3).map(f => (
            <li key={f} style={{ display:'flex', alignItems:'center', gap:6, fontSize:11, color:'#475569', marginBottom:5 }}>
              <FaCheckCircle style={{ color:'#22c55e', fontSize:9, flexShrink:0 }} />{f}
            </li>
          ))}
        </ul>

        {/* Footer */}
        <div style={{ display:'flex', alignItems:'center', justifyContent:'space-between', paddingTop:12, borderTop:'1px solid #f1f5f9' }}>
          <span style={{ color:'#2563EB', fontWeight:700, fontSize:13 }}>{s.price}</span>
          <Link to={`/services/${s.slug}`}
            style={{ display:'flex', alignItems:'center', gap:6, fontSize:13, fontWeight:700, color:'#0F172A', textDecoration:'none', transition:'color 0.2s' }}
            onMouseEnter={e=>e.currentTarget.style.color='#2563EB'}
            onMouseLeave={e=>e.currentTarget.style.color='#0F172A'}>
            Details
            <span style={{ width:24, height:24, borderRadius:'50%', background:'#eff6ff', display:'inline-flex', alignItems:'center', justifyContent:'center' }}>
              <FaArrowRight style={{ color:'#2563EB', fontSize:9 }} />
            </span>
          </Link>
        </div>
      </div>
    </motion.div>
  );
}

export default function Services() {
  return (
    <>
      <Helmet>
        <title>Our Services | Daksh Cargo Packers & Movers</title>
        <meta name="description" content="Home relocation, office moving, car & bike transport, warehouse storage — complete moving solutions by Daksh Cargo across India." />
      </Helmet>

      {/* ── Hero ── */}
      <div style={{ position:'relative', background:'#0F172A', padding:'80px 24px', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, backgroundImage:'url(https://images.unsplash.com/photo-1594032194509-0056023973b2?w=1400&q=70)', backgroundSize:'cover', backgroundPosition:'center', opacity:0.12 }} />
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(105deg,rgba(11,17,32,0.98) 0%,rgba(11,17,32,0.78) 100%)' }} />
        <div style={{ position:'absolute', bottom:0, left:0, width:480, height:480, borderRadius:'50%', background:'radial-gradient(circle,rgba(37,99,235,0.15) 0%,transparent 70%)' }} />

        <div style={{ position:'relative', maxWidth:1280, margin:'0 auto' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14, fontSize:13, color:'#64748b' }}>
            <Link to="/" style={{ color:'#64748b', textDecoration:'none', transition:'color 0.2s' }} onMouseEnter={e=>e.currentTarget.style.color='#fff'} onMouseLeave={e=>e.currentTarget.style.color='#64748b'}>Home</Link>
            <span>/</span>
            <span style={{ color:'#fff', fontWeight:500 }}>Services</span>
          </div>
          <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}
            style={{ fontWeight:900, color:'#fff', fontSize:'clamp(2rem,4.5vw,3.4rem)', lineHeight:1.1, marginBottom:12 }}>
            Our Moving Services
          </motion.h1>
          <motion.p initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.12 }}
            style={{ color:'#94a3b8', fontSize:16, maxWidth:520, lineHeight:1.7 }}>
            End-to-end relocation — home, office, vehicle, storage. Transparent pricing, no surprises.
          </motion.p>

          {/* Quick stats */}
          <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.25 }}
            style={{ display:'flex', flexWrap:'wrap', gap:12, marginTop:32 }}>
            {[['8+','Services'],['50+','Cities'],['5,000+','Happy Customers'],['10+','Years']].map(([n,l]) => (
              <div key={l} style={{ background:'rgba(255,255,255,0.08)', border:'1px solid rgba(255,255,255,0.14)', borderRadius:12, padding:'10px 20px', backdropFilter:'blur(10px)' }}>
                <span style={{ color:'#f97316', fontWeight:900, fontSize:18 }}>{n}</span>
                <span style={{ color:'rgba(255,255,255,0.65)', fontSize:12, marginLeft:6 }}>{l}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* ── Grid ── */}
      <section style={S.wrap}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 24px' }}>

          {/* Section header */}
          <div style={{ textAlign:'center', maxWidth:560, margin:'0 auto 48px' }}>
            <span style={{ display:'inline-flex', alignItems:'center', gap:8, background:'#eff6ff', color:'#2563EB', borderRadius:99, padding:'6px 16px', fontSize:11, fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:14 }}>
              <span style={{ width:6, height:6, borderRadius:'50%', background:'#2563EB' }} />Complete Service Range
            </span>
            <h2 style={{ fontWeight:900, color:'#0F172A', fontSize:'clamp(1.7rem,3vw,2.4rem)', lineHeight:1.2, marginBottom:12 }}>
              Everything You Need for a Perfect Move
            </h2>
            <p style={{ color:'#64748b', fontSize:16, lineHeight:1.7 }}>
              From single-item pickups to full home relocations — we have a solution for every need and every budget.
            </p>
          </div>

          <div style={S.grid}>
            {services.map((s, i) => <ServiceCard key={s.id} s={s} i={i} />)}
          </div>

          {/* CTA banner */}
          <motion.div
            initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
            style={{ marginTop:64, borderRadius:24, overflow:'hidden', background:'linear-gradient(135deg, #0F172A 0%, #1e3a5f 100%)', padding:'48px 40px', textAlign:'center', boxShadow:'0 20px 60px rgba(15,23,42,0.30)' }}>
            <div style={{ fontSize:40, marginBottom:12 }}>🤔</div>
            <h3 style={{ color:'#fff', fontWeight:900, fontSize:'clamp(1.3rem,3vw,2rem)', marginBottom:10 }}>
              Not Sure Which Service You Need?
            </h3>
            <p style={{ color:'#94a3b8', fontSize:16, marginBottom:28, maxWidth:480, margin:'0 auto 28px' }}>
              Our experts will assess your requirements and recommend the most efficient and affordable solution.
            </p>
            <div style={{ display:'flex', flexWrap:'wrap', gap:12, justifyContent:'center' }}>
              <Link to="/quote" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'#f97316', color:'#fff', fontWeight:700, fontSize:14, padding:'13px 28px', borderRadius:12, textDecoration:'none', boxShadow:'0 6px 20px rgba(249,115,22,0.40)', transition:'background 0.2s, transform 0.18s' }}
                onMouseEnter={e=>{ e.currentTarget.style.background='#ea6c07'; e.currentTarget.style.transform='scale(1.04)'; }}
                onMouseLeave={e=>{ e.currentTarget.style.background='#f97316'; e.currentTarget.style.transform='scale(1)'; }}>
                <FaArrowRight style={{ fontSize:12 }} />Get Free Quote
              </Link>
              <a href={`tel:${CONTACT.phone1}`} style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(255,255,255,0.10)', backdropFilter:'blur(8px)', border:'1px solid rgba(255,255,255,0.20)', color:'#fff', fontWeight:700, fontSize:14, padding:'13px 28px', borderRadius:12, textDecoration:'none', transition:'background 0.2s' }}
                onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.18)'}
                onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.10)'}>
                <FaPhone style={{ fontSize:13 }} />Call an Expert
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
