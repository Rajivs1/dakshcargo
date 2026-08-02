import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaCheckCircle, FaPhone, FaWhatsapp, FaArrowRight, FaStar } from 'react-icons/fa';
import QuoteForm from '../components/QuoteForm';
import { CONTACT } from '../data/contact';

const PERKS = [
  { icon:'🔍', text:'Free home survey by certified expert' },
  { icon:'⚡', text:'Quote delivered within 2 hours' },
  { icon:'🚫', text:'No obligation, no spam' },
  { icon:'💰', text:'Best price guarantee — we match competitors' },
  { icon:'📋', text:'All-inclusive pricing, zero hidden charges' },
  { icon:'🛡️', text:'Full transit insurance on every move' },
];

const STEPS = [
  { n:'01', title:'Submit the form', desc:'Takes less than 2 minutes to fill' },
  { n:'02', title:'Expert calls you', desc:'Within 2 hours of submission' },
  { n:'03', title:'Free home survey', desc:'We visit and assess your goods' },
  { n:'04', title:'Receive final quote', desc:'All-inclusive, no surprises' },
];

export default function Quote() {
  return (
    <>
      <Helmet>
        <title>Get Free Quote | Daksh Cargo Packers & Movers</title>
        <meta name="description" content="Get a free moving quote from Daksh Cargo Packers & Movers, Bengaluru. Our expert will contact you within 2 hours." />
      </Helmet>

      {/* ── Hero ── */}
      <div style={{ background:'#0F172A', padding:'72px 24px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, opacity:0.04, backgroundImage:'radial-gradient(circle,#fff 1px,transparent 1px)', backgroundSize:'32px 32px' }} />
        <div style={{ position:'absolute', top:0, right:0, width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle,rgba(249,115,22,0.12) 0%,transparent 70%)' }} />
        <div style={{ position:'relative', maxWidth:1280, margin:'0 auto' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14, fontSize:13, color:'#64748b' }}>
            <Link to="/" style={{ color:'#64748b', textDecoration:'none', transition:'color 0.2s' }} onMouseEnter={e=>e.currentTarget.style.color='#fff'} onMouseLeave={e=>e.currentTarget.style.color='#64748b'}>Home</Link>
            <span>/</span>
            <span style={{ color:'#fff', fontWeight:500 }}>Get Free Quote</span>
          </div>
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(249,115,22,0.15)', border:'1px solid rgba(249,115,22,0.30)', borderRadius:99, padding:'6px 16px', marginBottom:16 }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:'#f97316', boxShadow:'0 0 6px #f97316' }} />
              <span style={{ color:'#fdba74', fontSize:12, fontWeight:600 }}>Free, No-Obligation Quote</span>
            </div>
            <h1 style={{ fontWeight:900, color:'#fff', fontSize:'clamp(2rem,4.5vw,3.4rem)', lineHeight:1.1, marginBottom:12 }}>
              Get Your Free Moving Quote
            </h1>
            <p style={{ color:'#94a3b8', fontSize:16, maxWidth:500, lineHeight:1.7 }}>
              Tell us about your move and we'll deliver an honest, all-inclusive quote in under 2 hours.
            </p>
            {/* Stars */}
            <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:16 }}>
              {[1,2,3,4,5].map(i => <FaStar key={i} style={{ color:'#fbbf24', fontSize:14 }} />)}
              <span style={{ color:'#fff', fontWeight:700, fontSize:14 }}>4.9/5</span>
              <span style={{ color:'#64748b', fontSize:13 }}>· 2,400+ happy customers</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Content ── */}
      <section style={{ padding:'56px 0', background:'#F8FAFC' }}>
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'0 24px' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr', gap:28 }} className="quote-grid">

            {/* ── Form ── */}
            <motion.div initial={{ opacity:0, x:-24 }} animate={{ opacity:1, x:0 }}
              style={{ background:'#fff', borderRadius:24, border:'1px solid #f1f5f9', boxShadow:'0 8px 40px rgba(0,0,0,0.07)', overflow:'hidden' }}>
              {/* Form header */}
              <div style={{ background:'linear-gradient(135deg, #f97316 0%, #ea580c 100%)', padding:'22px 28px', display:'flex', alignItems:'center', gap:14 }}>
                <div style={{ width:44, height:44, borderRadius:14, background:'rgba(255,255,255,0.18)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:22 }}>
                  📋
                </div>
                <div>
                  <h2 style={{ color:'#fff', fontWeight:900, fontSize:18, lineHeight:1.1 }}>Free Quote Request</h2>
                  <p style={{ color:'rgba(255,255,255,0.75)', fontSize:12, marginTop:2 }}>Our team calls you within 2 hours</p>
                </div>
                <div style={{ marginLeft:'auto', background:'rgba(255,255,255,0.18)', borderRadius:99, padding:'5px 12px', display:'flex', alignItems:'center', gap:6 }}>
                  <span style={{ width:7, height:7, borderRadius:'50%', background:'#4ade80', boxShadow:'0 0 5px #4ade80' }} />
                  <span style={{ color:'#fff', fontSize:11, fontWeight:600 }}>Available Now</span>
                </div>
              </div>
              <QuoteForm />
            </motion.div>

            {/* ── Sidebar ── */}
            <motion.div initial={{ opacity:0, x:24 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.15 }}
              style={{ display:'flex', flexDirection:'column', gap:20 }}>

              {/* Perks card */}
              <div style={{ background:'#fff', borderRadius:20, border:'1px solid #f1f5f9', boxShadow:'0 2px 12px rgba(0,0,0,0.04)', padding:'24px' }}>
                <h3 style={{ fontWeight:800, color:'#0F172A', fontSize:16, marginBottom:18 }}>Why Get a Quote from Us?</h3>
                <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                  {PERKS.map(p => (
                    <div key={p.text} style={{ display:'flex', alignItems:'flex-start', gap:10 }}>
                      <div style={{ width:32, height:32, borderRadius:9, background:'#f0fdf4', border:'1px solid #dcfce7', display:'flex', alignItems:'center', justifyContent:'center', fontSize:15, flexShrink:0 }}>
                        {p.icon}
                      </div>
                      <span style={{ fontSize:13, color:'#475569', lineHeight:1.55, paddingTop:6 }}>{p.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Call card */}
              <div style={{ background:'linear-gradient(145deg, #1e40af 0%, #2563EB 100%)', borderRadius:20, padding:'24px', color:'#fff', boxShadow:'0 12px 36px rgba(37,99,235,0.35)' }}>
                <h3 style={{ fontWeight:800, fontSize:17, marginBottom:6 }}>Prefer to Call?</h3>
                <p style={{ color:'rgba(255,255,255,0.72)', fontSize:13, marginBottom:18, lineHeight:1.6 }}>
                  Our moving experts are available Mon–Sat, 8 AM to 8 PM.
                </p>
                <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                  <a href={`tel:${CONTACT.phone1}`}
                    style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, background:'#fff', color:'#1d4ed8', fontWeight:700, fontSize:14, padding:'12px', borderRadius:12, textDecoration:'none', transition:'background 0.2s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='#eff6ff'}
                    onMouseLeave={e=>e.currentTarget.style.background='#fff'}>
                    <FaPhone style={{ fontSize:13 }} />{CONTACT.phone1Display}
                  </a>
                  <a href={`tel:${CONTACT.phone2}`}
                    style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, background:'rgba(255,255,255,0.12)', color:'#fff', fontWeight:700, fontSize:14, padding:'12px', borderRadius:12, textDecoration:'none', border:'1px solid rgba(255,255,255,0.22)', transition:'background 0.2s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.20)'}
                    onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.12)'}>
                    <FaPhone style={{ fontSize:13 }} />{CONTACT.phone2Display}
                  </a>
                  <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer"
                    style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, background:'#22c55e', color:'#fff', fontWeight:700, fontSize:14, padding:'12px', borderRadius:12, textDecoration:'none', transition:'background 0.2s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='#16a34a'}
                    onMouseLeave={e=>e.currentTarget.style.background='#22c55e'}>
                    <FaWhatsapp style={{ fontSize:16 }} />Chat on WhatsApp
                  </a>
                </div>
              </div>

              {/* Process steps */}
              <div style={{ background:'#fff', borderRadius:20, border:'1px solid #f1f5f9', boxShadow:'0 2px 12px rgba(0,0,0,0.04)', padding:'24px' }}>
                <h3 style={{ fontWeight:800, color:'#0F172A', fontSize:16, marginBottom:18 }}>What Happens Next?</h3>
                <div style={{ display:'flex', flexDirection:'column', gap:14 }}>
                  {STEPS.map((s, i) => (
                    <div key={s.n} style={{ display:'flex', alignItems:'flex-start', gap:14 }}>
                      <div style={{ width:36, height:36, borderRadius:'50%', background: i===0?'#2563EB':'#f0f9ff', border:`2px solid ${i===0?'#2563EB':'#bae6fd'}`, display:'flex', alignItems:'center', justifyContent:'center', fontWeight:900, fontSize:12, color: i===0?'#fff':'#0369a1', flexShrink:0 }}>
                        {s.n}
                      </div>
                      <div style={{ paddingTop:2 }}>
                        <p style={{ fontWeight:700, color:'#0F172A', fontSize:13, marginBottom:1 }}>{s.title}</p>
                        <p style={{ color:'#94a3b8', fontSize:12 }}>{s.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div style={{ marginTop:20, paddingTop:16, borderTop:'1px solid #f1f5f9', display:'flex', justifyContent:'center' }}>
                  <Link to="/track-order" style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, fontWeight:700, color:'#2563EB', textDecoration:'none' }}>
                    Track existing order <FaArrowRight style={{ fontSize:10 }} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <style>{`@media(min-width:1024px){.quote-grid{grid-template-columns:3fr 2fr !important;}}`}</style>
    </>
  );
}
