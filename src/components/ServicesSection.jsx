import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import { services } from '../data/services';

const SCard = ({ s, i }) => (
  <motion.div
    initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}}
    transition={{duration:0.45, delay:i*0.07}} viewport={{once:true}}
    style={{
      background:'#fff', borderRadius:20, overflow:'hidden',
      border:'1px solid #f1f5f9',
      boxShadow:'0 2px 12px rgba(0,0,0,0.05)',
      transition:'transform 0.28s ease, box-shadow 0.28s ease',
      display:'flex', flexDirection:'column',
    }}
    onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-8px)'; e.currentTarget.style.boxShadow='0 24px 56px rgba(37,99,235,0.13)'; }}
    onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 2px 12px rgba(0,0,0,0.05)'; }}>

    {/* Image */}
    <div style={{position:'relative', height:192, overflow:'hidden', background:'#e2e8f0'}}>
      <img src={s.image} alt={s.title} loading="lazy"
        style={{width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.5s ease'}}
        onMouseEnter={e=>e.currentTarget.style.transform='scale(1.08)'}
        onMouseLeave={e=>e.currentTarget.style.transform='none'} />
      <div style={{position:'absolute', inset:0, background:'linear-gradient(to top, rgba(0,0,0,0.70) 0%, rgba(0,0,0,0.10) 60%, transparent 100%)'}} />
      {s.badge && (
        <span style={{
          position:'absolute', top:12, right:12,
          background:'#f97316', color:'#fff', fontSize:10, fontWeight:700,
          padding:'4px 10px', borderRadius:99, textTransform:'uppercase', letterSpacing:'0.06em',
        }}>{s.badge}</span>
      )}
      <div style={{
        position:'absolute', bottom:12, left:12,
        display:'flex', alignItems:'center', gap:6,
        background:'rgba(0,0,0,0.45)', backdropFilter:'blur(8px)',
        border:'1px solid rgba(255,255,255,0.20)',
        borderRadius:99, padding:'5px 12px',
      }}>
        <span style={{fontSize:16}}>{s.icon}</span>
        <span style={{color:'#fff', fontSize:11, fontWeight:600}}>{s.title}</span>
      </div>
    </div>

    {/* Body */}
    <div style={{padding:'20px', display:'flex', flexDirection:'column', flex:1}}>
      <p style={{color:'#64748b', fontSize:13, lineHeight:1.65, marginBottom:14, flex:1,
        display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden'}}>
        {s.shortDesc}
      </p>
      <ul style={{listStyle:'none', marginBottom:16}}>
        {s.features.slice(0,3).map(f => (
          <li key={f} style={{display:'flex', alignItems:'center', gap:6, fontSize:11, color:'#475569', marginBottom:4}}>
            <FaCheckCircle style={{color:'#22c55e', fontSize:9, flexShrink:0}} />{f}
          </li>
        ))}
      </ul>
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', paddingTop:12, borderTop:'1px solid #f1f5f9'}}>
        <span style={{color:'#2563EB', fontWeight:700, fontSize:13}}>{s.price}</span>
        <Link to={`/services/${s.slug}`}
          style={{
            display:'flex', alignItems:'center', gap:6, fontSize:13, fontWeight:700,
            color:'#1e293b', transition:'color 0.2s',
          }}
          onMouseEnter={e=>e.currentTarget.style.color='#2563EB'}
          onMouseLeave={e=>e.currentTarget.style.color='#1e293b'}
          aria-label={`Details about ${s.title}`}>
          Details
          <span style={{
            width:24, height:24, borderRadius:'50%', background:'#eff6ff',
            display:'inline-flex', alignItems:'center', justifyContent:'center',
            transition:'background 0.2s',
          }}>
            <FaArrowRight style={{color:'#2563EB', fontSize:9}} />
          </span>
        </Link>
      </div>
    </div>
  </motion.div>
);

export default function ServicesSection() {
  return (
    <section style={{padding:'80px 0', background:'#F8FAFC'}} id="services">
      <div style={{maxWidth:1280, margin:'0 auto', padding:'0 24px'}}>

        {/* Heading */}
        <div style={{textAlign:'center', maxWidth:560, margin:'0 auto 48px'}}>
          <span style={{
            display:'inline-flex', alignItems:'center', gap:8,
            background:'#eff6ff', color:'#2563EB', borderRadius:99,
            padding:'6px 16px', fontSize:11, fontWeight:700,
            letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:14,
          }}>
            <span style={{width:6, height:6, borderRadius:'50%', background:'#2563EB'}} />
            What We Offer
          </span>
          <h2 style={{fontSize:'clamp(1.7rem,3vw,2.4rem)', fontWeight:900, color:'#0F172A', lineHeight:1.2, marginBottom:12}}>
            Our Premium Moving Services
          </h2>
          <p style={{color:'#64748b', fontSize:16, lineHeight:1.7}}>
            End-to-end relocation — home, office, vehicle, storage. Transparent pricing, no surprises.
          </p>
        </div>

        {/* Grid */}
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(260px,1fr))', gap:24}}>
          {services.map((s,i) => <SCard key={s.id} s={s} i={i} />)}
        </div>

        {/* CTA */}
        <div style={{textAlign:'center', marginTop:48}}>
          <Link to="/services" style={{
            display:'inline-flex', alignItems:'center', gap:8,
            background:'#0F172A', color:'#fff', fontWeight:700, fontSize:14,
            padding:'14px 32px', borderRadius:12, boxShadow:'0 6px 20px rgba(15,23,42,0.25)',
            transition:'background 0.2s, transform 0.18s',
          }}
          onMouseEnter={e=>{ e.currentTarget.style.background='#2563EB'; e.currentTarget.style.transform='scale(1.04)'; }}
          onMouseLeave={e=>{ e.currentTarget.style.background='#0F172A'; e.currentTarget.style.transform='scale(1)'; }}>
            Explore All Services <FaArrowRight style={{fontSize:12}} />
          </Link>
        </div>
      </div>
    </section>
  );
}
