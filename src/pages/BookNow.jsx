import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaShieldAlt, FaTruck, FaCheckCircle, FaPhone, FaWhatsapp } from 'react-icons/fa';
import BookingForm from '../components/BookingForm';
import { CONTACT } from '../data/contact';

const GUARANTEES = [
  { icon:'💥', text:'Zero damage guarantee' },
  { icon:'⏰', text:'On-time pickup & delivery' },
  { icon:'📍', text:'Live GPS tracking' },
  { icon:'🛡️', text:'Full transit insurance' },
  { icon:'💰', text:'No hidden charges' },
  { icon:'🎧', text:'24×7 customer support' },
];

const FLEET = [
  { name:'Tata Ace / Mini Truck', cap:'Up to 500 kg', icon:'🚐' },
  { name:'Bolero Pickup',         cap:'500 kg – 1 ton', icon:'🛻' },
  { name:'14 ft Truck',           cap:'1 – 3 tons', icon:'🚚' },
  { name:'20 ft Container',       cap:'3 – 7 tons', icon:'🚛' },
];

const PAYMENT = [
  'No advance payment required',
  'Pay after confirmation',
  'UPI, Cards, Cash, Net Banking',
  'EMI available for ₹20,000+',
];

export default function BookNow() {
  return (
    <>
      <Helmet>
        <title>Book Your Move | Daksh Cargo Packers & Movers</title>
        <meta name="description" content="Book your move with Daksh Cargo Packers & Movers in Bengaluru. Fast, easy online booking — confirmation within 60 minutes." />
      </Helmet>

      {/* ── Hero ── */}
      <div style={{ background:'#0F172A', padding:'72px 24px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, opacity:0.04, backgroundImage:'radial-gradient(circle,#fff 1px,transparent 1px)', backgroundSize:'32px 32px' }} />
        <div style={{ position:'absolute', top:0, left:0, width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle,rgba(37,99,235,0.15) 0%,transparent 70%)' }} />
        <div style={{ position:'relative', maxWidth:1280, margin:'0 auto' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14, fontSize:13, color:'#64748b' }}>
            <Link to="/" style={{ color:'#64748b', textDecoration:'none' }} onMouseEnter={e=>e.currentTarget.style.color='#fff'} onMouseLeave={e=>e.currentTarget.style.color='#64748b'}>Home</Link>
            <span>/</span>
            <span style={{ color:'#fff', fontWeight:500 }}>Book Your Move</span>
          </div>
          <motion.div initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }}>
            <div style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(37,99,235,0.18)', border:'1px solid rgba(37,99,235,0.35)', borderRadius:99, padding:'6px 16px', marginBottom:16 }}>
              <span style={{ width:7, height:7, borderRadius:'50%', background:'#60a5fa', boxShadow:'0 0 6px #60a5fa' }} />
              <span style={{ color:'#93c5fd', fontSize:12, fontWeight:600 }}>Confirmation Within 60 Minutes</span>
            </div>
            <h1 style={{ fontWeight:900, color:'#fff', fontSize:'clamp(2rem,4.5vw,3.4rem)', lineHeight:1.1, marginBottom:12 }}>
              Book Your Move Online
            </h1>
            <p style={{ color:'#94a3b8', fontSize:16, maxWidth:500, lineHeight:1.7, marginBottom:20 }}>
              Fill in your details and our team will confirm your booking within 60 minutes — no advance payment needed.
            </p>
            {/* Quick badges */}
            <div style={{ display:'flex', flexWrap:'wrap', gap:10 }}>
              {['No Advance Payment','GPS Tracked','Fully Insured','Free Survey'].map(b => (
                <span key={b} style={{ display:'inline-flex', alignItems:'center', gap:6, background:'rgba(255,255,255,0.09)', border:'1px solid rgba(255,255,255,0.15)', borderRadius:99, padding:'5px 12px', color:'rgba(255,255,255,0.80)', fontSize:12, fontWeight:500 }}>
                  <FaCheckCircle style={{ color:'#4ade80', fontSize:9 }} />{b}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Content ── */}
      <section style={{ padding:'56px 0', background:'#F8FAFC' }}>
        <div style={{ maxWidth:1200, margin:'0 auto', padding:'0 24px' }}>
          <div style={{ display:'grid', gridTemplateColumns:'1fr', gap:28 }} className="book-grid">

            {/* ── Booking Form ── */}
            <motion.div initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }}
              style={{ background:'#fff', borderRadius:24, border:'1px solid #f1f5f9', boxShadow:'0 8px 40px rgba(0,0,0,0.07)', overflow:'hidden' }}>
              {/* Form header */}
              <div style={{ background:'linear-gradient(135deg, #2563EB 0%, #1d4ed8 100%)', padding:'22px 28px', display:'flex', alignItems:'center', gap:14 }}>
                <div style={{ width:44, height:44, borderRadius:14, background:'rgba(255,255,255,0.18)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:22 }}>
                  🚚
                </div>
                <div>
                  <h2 style={{ color:'#fff', fontWeight:900, fontSize:18, lineHeight:1.1 }}>Booking Details</h2>
                  <p style={{ color:'rgba(255,255,255,0.72)', fontSize:12, marginTop:2 }}>Confirmation within 60 minutes</p>
                </div>
                <div style={{ marginLeft:'auto', background:'rgba(255,255,255,0.15)', borderRadius:99, padding:'5px 12px', display:'flex', alignItems:'center', gap:6 }}>
                  <span style={{ width:7, height:7, borderRadius:'50%', background:'#4ade80', boxShadow:'0 0 5px #4ade80' }} />
                  <span style={{ color:'#fff', fontSize:11, fontWeight:600 }}>Fast Booking</span>
                </div>
              </div>
              <BookingForm />
            </motion.div>

            {/* ── Sidebar ── */}
            <motion.div initial={{ opacity:0, x:24 }} animate={{ opacity:1, x:0 }} transition={{ delay:0.15 }}
              style={{ display:'flex', flexDirection:'column', gap:20 }}>

              {/* Guarantees */}
              <div style={{ background:'#fff', borderRadius:20, border:'1px solid #f1f5f9', boxShadow:'0 2px 12px rgba(0,0,0,0.04)', padding:'24px' }}>
                <h3 style={{ fontWeight:800, color:'#0F172A', fontSize:16, marginBottom:18, display:'flex', alignItems:'center', gap:8 }}>
                  <FaShieldAlt style={{ color:'#2563EB', fontSize:18 }} />Our Guarantees
                </h3>
                <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
                  {GUARANTEES.map((g, i) => (
                    <div key={g.text} style={{ display:'flex', alignItems:'center', gap:12, padding:'10px 0', borderBottom: i<GUARANTEES.length-1 ? '1px solid #f8fafc':'none' }}>
                      <span style={{ fontSize:18 }}>{g.icon}</span>
                      <span style={{ fontSize:13, color:'#475569', fontWeight:500 }}>{g.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Payment info */}
              <div style={{ background:'#f0fdf4', border:'1.5px solid #86efac', borderRadius:20, padding:'22px' }}>
                <h3 style={{ fontWeight:800, color:'#15803d', fontSize:15, marginBottom:14 }}>💳 Payment Options</h3>
                <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                  {PAYMENT.map(p => (
                    <div key={p} style={{ display:'flex', alignItems:'center', gap:8, fontSize:13, color:'#166534' }}>
                      <FaCheckCircle style={{ color:'#22c55e', fontSize:11, flexShrink:0 }} />{p}
                    </div>
                  ))}
                </div>
              </div>

              {/* Our Fleet */}
              <div style={{ background:'#fff', borderRadius:20, border:'1px solid #f1f5f9', boxShadow:'0 2px 12px rgba(0,0,0,0.04)', padding:'24px' }}>
                <h3 style={{ fontWeight:800, color:'#0F172A', fontSize:15, marginBottom:16, display:'flex', alignItems:'center', gap:8 }}>
                  <FaTruck style={{ color:'#2563EB', fontSize:18 }} />Our Fleet
                </h3>
                <div style={{ display:'flex', flexDirection:'column', gap:0 }}>
                  {FLEET.map((v, i) => (
                    <div key={v.name} style={{ display:'flex', alignItems:'center', justifyContent:'space-between', padding:'10px 0', borderBottom: i<FLEET.length-1 ? '1px solid #f8fafc':'none' }}>
                      <span style={{ display:'flex', alignItems:'center', gap:8, fontSize:13, color:'#0F172A', fontWeight:500 }}>
                        <span style={{ fontSize:18 }}>{v.icon}</span>{v.name}
                      </span>
                      <span style={{ fontSize:11, color:'#94a3b8', background:'#f1f5f9', padding:'2px 8px', borderRadius:99 }}>{v.cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact */}
              <div style={{ background:'#0F172A', borderRadius:20, padding:'22px', color:'#fff' }}>
                <p style={{ fontWeight:700, fontSize:14, marginBottom:12 }}>Need help before booking?</p>
                <div style={{ display:'flex', flexDirection:'column', gap:8 }}>
                  <a href={`tel:${CONTACT.phone1}`}
                    style={{ display:'flex', alignItems:'center', gap:8, background:'rgba(255,255,255,0.08)', color:'#fff', padding:'11px 14px', borderRadius:10, textDecoration:'none', fontSize:13, fontWeight:600, border:'1px solid rgba(255,255,255,0.12)', transition:'background 0.2s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='rgba(255,255,255,0.16)'}
                    onMouseLeave={e=>e.currentTarget.style.background='rgba(255,255,255,0.08)'}>
                    <FaPhone style={{ color:'#60a5fa', fontSize:13 }} />{CONTACT.phone1Display}
                  </a>
                  <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer"
                    style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, background:'#22c55e', color:'#fff', padding:'11px 14px', borderRadius:10, textDecoration:'none', fontSize:13, fontWeight:700, transition:'background 0.2s' }}
                    onMouseEnter={e=>e.currentTarget.style.background='#16a34a'}
                    onMouseLeave={e=>e.currentTarget.style.background='#22c55e'}>
                    <FaWhatsapp style={{ fontSize:16 }} />Chat on WhatsApp
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <style>{`@media(min-width:1024px){.book-grid{grid-template-columns:3fr 2fr !important;}}`}</style>
    </>
  );
}
