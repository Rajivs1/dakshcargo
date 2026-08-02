import { useParams, Link, Navigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaArrowRight, FaPhone, FaStar, FaShieldAlt, FaWhatsapp, FaMapMarkerAlt } from 'react-icons/fa';
import { services } from '../data/services';
import { CONTACT } from '../data/contact';
import TestimonialsSection from '../components/TestimonialsSection';

const PROCESS_STEPS = [
  { n:1, title:'Free Survey & Quote',    desc:'Our expert visits to assess your items and provides an all-inclusive quote — no surprises.' },
  { n:2, title:'Packing & Protection',   desc:'Premium bubble wrap, foam and HR boxes protect every item, especially fragile valuables.' },
  { n:3, title:'Safe Transportation',    desc:'GPS-tracked dedicated vehicles with experienced drivers ensure on-time, damage-free transit.' },
  { n:4, title:'Delivery & Unpacking',   desc:'We deliver, unpack and place your items exactly where you want them.' },
];

const TRUST = [
  { icon:'🛡️', label:'Fully Insured' },
  { icon:'📍', label:'GPS Tracked' },
  { icon:'⏰', label:'On-Time Delivery' },
  { icon:'⭐', label:'4.9★ Rated' },
];

export default function ServiceDetail() {
  const { slug } = useParams();
  const service  = services.find(s => s.slug === slug);

  if (!service) return <Navigate to="/services" replace />;

  const related = services.filter(s => s.slug !== slug).slice(0, 3);

  return (
    <>
      <Helmet>
        <title>{service.title} | Daksh Cargo Packers & Movers</title>
        <meta name="description" content={service.shortDesc} />
      </Helmet>

      {/* ── Hero Image Banner ── */}
      <div style={{ position:'relative', height:'clamp(260px, 40vw, 420px)', overflow:'hidden' }}>
        <img src={service.image} alt={service.title}
          style={{ width:'100%', height:'100%', objectFit:'cover' }} />
        {/* Overlay */}
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(105deg, rgba(11,17,32,0.94) 0%, rgba(11,17,32,0.70) 55%, rgba(11,17,32,0.25) 100%)' }} />
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(11,17,32,0.60) 0%, transparent 50%)' }} />

        <div style={{ position:'absolute', inset:0, display:'flex', alignItems:'center' }}>
          <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 24px', width:'100%' }}>
            <motion.div initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} transition={{ duration:0.6 }}>
              {/* Breadcrumb */}
              <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:16, fontSize:13 }}>
                <Link to="/" style={{ color:'rgba(255,255,255,0.55)', textDecoration:'none', transition:'color 0.2s' }} onMouseEnter={e=>e.currentTarget.style.color='#fff'} onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.55)'}>Home</Link>
                <span style={{ color:'rgba(255,255,255,0.30)' }}>/</span>
                <Link to="/services" style={{ color:'rgba(255,255,255,0.55)', textDecoration:'none', transition:'color 0.2s' }} onMouseEnter={e=>e.currentTarget.style.color='#fff'} onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.55)'}>Services</Link>
                <span style={{ color:'rgba(255,255,255,0.30)' }}>/</span>
                <span style={{ color:'#fff', fontWeight:500 }}>{service.title}</span>
              </div>

              {/* Icon + badge */}
              <div style={{ display:'flex', alignItems:'center', gap:12, marginBottom:12 }}>
                <div style={{ width:52, height:52, borderRadius:16, background:'rgba(255,255,255,0.15)', backdropFilter:'blur(10px)', border:'1px solid rgba(255,255,255,0.25)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:24 }}>
                  {service.icon}
                </div>
                {service.badge && (
                  <span style={{ background:'#f97316', color:'#fff', fontSize:11, fontWeight:700, padding:'4px 14px', borderRadius:99, letterSpacing:'0.06em', textTransform:'uppercase' }}>
                    {service.badge}
                  </span>
                )}
              </div>

              <h1 style={{ fontWeight:900, color:'#fff', fontSize:'clamp(1.8rem,4vw,3rem)', lineHeight:1.1, marginBottom:10 }}>
                {service.title}
              </h1>
              <p style={{ color:'#94a3b8', fontSize:16, maxWidth:520, lineHeight:1.65 }}>{service.shortDesc}</p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* ── Main Body ── */}
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'56px 24px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'1fr', gap:32 }} className="svc-detail-grid">

          {/* ── Left: Main Content ── */}
          <div style={{ display:'flex', flexDirection:'column', gap:32 }}>

            {/* Description */}
            <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
              <h2 style={{ fontWeight:900, color:'#0F172A', fontSize:'clamp(1.2rem,2.5vw,1.6rem)', marginBottom:14 }}>
                About {service.title}
              </h2>
              <p style={{ color:'#64748b', fontSize:16, lineHeight:1.8 }}>{service.description}</p>
            </motion.div>

            {/* What's Included */}
            <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
              style={{ background:'#f0f9ff', border:'1px solid #bae6fd', borderRadius:20, padding:28 }}>
              <h3 style={{ fontWeight:800, color:'#0F172A', fontSize:18, marginBottom:18 }}>✅ What's Included</h3>
              <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:10 }}>
                {service.features.map(f => (
                  <div key={f} style={{ display:'flex', alignItems:'center', gap:10, background:'#fff', borderRadius:12, padding:'12px 14px', boxShadow:'0 1px 6px rgba(0,0,0,0.04)' }}>
                    <FaCheckCircle style={{ color:'#22c55e', fontSize:14, flexShrink:0 }} />
                    <span style={{ color:'#0F172A', fontWeight:600, fontSize:13 }}>{f}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Process */}
            <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}>
              <h3 style={{ fontWeight:800, color:'#0F172A', fontSize:18, marginBottom:20 }}>
                How We Handle Your {service.title}
              </h3>
              <div style={{ display:'flex', flexDirection:'column', gap:16 }}>
                {PROCESS_STEPS.map((step, i) => (
                  <div key={step.n} style={{ display:'flex', gap:16, alignItems:'flex-start' }}>
                    <div style={{ width:36, height:36, borderRadius:'50%', background:'linear-gradient(135deg,#2563EB,#1d4ed8)', color:'#fff', display:'flex', alignItems:'center', justifyContent:'center', fontWeight:900, fontSize:14, flexShrink:0, boxShadow:'0 4px 14px rgba(37,99,235,0.35)' }}>
                      {step.n}
                    </div>
                    <div>
                      <h4 style={{ fontWeight:700, color:'#0F172A', fontSize:14, marginBottom:3 }}>{step.title}</h4>
                      <p style={{ color:'#64748b', fontSize:13, lineHeight:1.65 }}>{step.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Trust badges */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(130px,1fr))', gap:12 }}>
              {TRUST.map(b => (
                <div key={b.label} style={{ background:'#fff', border:'1px solid #f1f5f9', borderRadius:16, padding:'18px 12px', textAlign:'center', boxShadow:'0 2px 8px rgba(0,0,0,0.04)', transition:'transform 0.2s' }}
                  onMouseEnter={e=>e.currentTarget.style.transform='translateY(-4px)'}
                  onMouseLeave={e=>e.currentTarget.style.transform='none'}>
                  <div style={{ fontSize:28, marginBottom:6 }}>{b.icon}</div>
                  <div style={{ fontWeight:700, color:'#0F172A', fontSize:12 }}>{b.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Sidebar ── */}
          <div style={{ display:'flex', flexDirection:'column', gap:16 }}>

            {/* Booking card */}
            <div style={{ background:'linear-gradient(145deg, #1e40af 0%, #2563EB 50%, #1d4ed8 100%)', borderRadius:24, padding:28, color:'#fff', position:'sticky', top:88, boxShadow:'0 20px 60px rgba(37,99,235,0.35)' }}>
              <div style={{ display:'flex', alignItems:'center', gap:6, marginBottom:6 }}>
                <FaStar style={{ color:'#fbbf24', fontSize:13 }} />
                <span style={{ fontSize:12, color:'rgba(255,255,255,0.72)' }}>Most Booked Service</span>
              </div>
              <h3 style={{ fontWeight:900, fontSize:20, marginBottom:4 }}>{service.title}</h3>
              <div style={{ fontSize:30, fontWeight:900, color:'#fde68a', marginBottom:20 }}>{service.price}</div>

              <ul style={{ listStyle:'none', marginBottom:24 }}>
                {service.features.map(f => (
                  <li key={f} style={{ display:'flex', alignItems:'center', gap:8, fontSize:13, color:'rgba(255,255,255,0.82)', marginBottom:8 }}>
                    <FaCheckCircle style={{ color:'#4ade80', fontSize:11, flexShrink:0 }} />{f}
                  </li>
                ))}
              </ul>

              <Link to="/quote" style={{ display:'block', textAlign:'center', background:'#f97316', color:'#fff', fontWeight:700, fontSize:14, padding:'13px', borderRadius:12, textDecoration:'none', marginBottom:10, transition:'background 0.2s, transform 0.18s', boxShadow:'0 4px 16px rgba(249,115,22,0.40)' }}
                onMouseEnter={e=>{ e.currentTarget.style.background='#ea6c07'; e.currentTarget.style.transform='scale(1.02)'; }}
                onMouseLeave={e=>{ e.currentTarget.style.background='#f97316'; e.currentTarget.style.transform='scale(1)'; }}>
                Get Free Quote
              </Link>
              <Link to="/book-now" style={{ display:'block', textAlign:'center', background:'rgba(255,255,255,0.12)', border:'1px solid rgba(255,255,255,0.22)', color:'#fff', fontWeight:700, fontSize:14, padding:'12px', borderRadius:12, textDecoration:'none', transition:'background 0.2s', marginBottom:16 }}
                onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.20)'}
                onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.12)'}>
                Book This Service
              </Link>

              <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                <a href={`tel:${CONTACT.phone1}`} style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, color:'rgba(255,255,255,0.80)', fontSize:13, textDecoration:'none', transition:'color 0.2s' }}
                  onMouseEnter={e=>e.currentTarget.style.color='#fff'}
                  onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.80)'}>
                  <FaPhone style={{ fontSize:11 }} />{CONTACT.phone1Display}
                </a>
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer"
                  style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, color:'rgba(255,255,255,0.80)', fontSize:13, textDecoration:'none', transition:'color 0.2s' }}
                  onMouseEnter={e=>e.currentTarget.style.color='#4ade80'}
                  onMouseLeave={e=>e.currentTarget.style.color='rgba(255,255,255,0.80)'}>
                  <FaWhatsapp style={{ fontSize:13 }} />Chat on WhatsApp
                </a>
              </div>
            </div>

            {/* Zero damage guarantee */}
            <div style={{ background:'#f0fdf4', border:'1.5px solid #86efac', borderRadius:20, padding:22 }}>
              <FaShieldAlt style={{ color:'#16a34a', fontSize:28, marginBottom:10 }} />
              <h4 style={{ fontWeight:800, color:'#15803d', fontSize:15, marginBottom:6 }}>Zero Damage Guarantee</h4>
              <p style={{ color:'#166534', fontSize:13, lineHeight:1.65 }}>
                If any item is damaged during transit, we cover the full replacement cost under our insurance policy — no questions asked.
              </p>
            </div>

            {/* Office address */}
            <div style={{ background:'#fff', border:'1px solid #f1f5f9', borderRadius:20, padding:20, boxShadow:'0 2px 8px rgba(0,0,0,0.04)' }}>
              <h4 style={{ fontWeight:700, color:'#0F172A', fontSize:13, textTransform:'uppercase', letterSpacing:'0.06em', marginBottom:12 }}>Our Office</h4>
              <div style={{ display:'flex', alignItems:'flex-start', gap:10 }}>
                <FaMapMarkerAlt style={{ color:'#2563EB', fontSize:14, marginTop:2, flexShrink:0 }} />
                <p style={{ color:'#64748b', fontSize:13, lineHeight:1.65 }}>
                  {CONTACT.address1}, {CONTACT.address2},<br />{CONTACT.city}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* ── Related Services ── */}
        <div style={{ marginTop:64 }}>
          <h3 style={{ fontWeight:900, color:'#0F172A', fontSize:'clamp(1.2rem,2.5vw,1.6rem)', marginBottom:24 }}>
            Related Services
          </h3>
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:20 }}>
            {related.map((s, i) => (
              <motion.div key={s.id}
                initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:i*0.1 }}
                style={{ background:'#fff', borderRadius:20, overflow:'hidden', border:'1px solid #f1f5f9', boxShadow:'0 2px 10px rgba(0,0,0,0.05)', transition:'transform 0.25s, box-shadow 0.25s' }}
                onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-6px)'; e.currentTarget.style.boxShadow='0 16px 40px rgba(37,99,235,0.10)'; }}
                onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 2px 10px rgba(0,0,0,0.05)'; }}>
                <div style={{ position:'relative', height:140, overflow:'hidden', background:'#e2e8f0' }}>
                  <img src={s.image} alt={s.title} loading="lazy" style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.5s ease' }}
                    onMouseEnter={e=>e.currentTarget.style.transform='scale(1.07)'}
                    onMouseLeave={e=>e.currentTarget.style.transform='none'} />
                  <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(0,0,0,0.50) 0%,transparent 60%)' }} />
                </div>
                <div style={{ padding:'16px' }}>
                  <h4 style={{ fontWeight:700, color:'#0F172A', fontSize:14, marginBottom:5, transition:'color 0.2s' }}
                    onMouseEnter={e=>e.currentTarget.style.color='#2563EB'}
                    onMouseLeave={e=>e.currentTarget.style.color='#0F172A'}>{s.title}</h4>
                  <p style={{ color:'#94a3b8', fontSize:12, lineHeight:1.6, marginBottom:10, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{s.shortDesc}</p>
                  <Link to={`/services/${s.slug}`} style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, fontWeight:700, color:'#2563EB', textDecoration:'none', transition:'color 0.2s' }}
                    onMouseEnter={e=>e.currentTarget.style.color='#f97316'}
                    onMouseLeave={e=>e.currentTarget.style.color='#2563EB'}>
                    View Details <FaArrowRight style={{ fontSize:10 }} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      <TestimonialsSection />

      <style>{`
        @media(min-width:1024px){
          .svc-detail-grid{ grid-template-columns: 2fr 1fr !important; }
        }
      `}</style>
    </>
  );
}
