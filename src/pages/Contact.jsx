import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaClock, FaArrowRight } from 'react-icons/fa';
import ContactForm from '../components/ContactForm';
import { CONTACT } from '../data/contact';

const InfoCard = ({ icon:Icon, title, lines, href, cta, accent, delay }) => (
  <motion.div initial={{ opacity:0, y:20 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay }}
    style={{ background:'#fff', borderRadius:20, padding:24, border:'1px solid #f1f5f9', boxShadow:'0 2px 12px rgba(0,0,0,0.04)', transition:'transform 0.25s, box-shadow 0.25s' }}
    onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-4px)'; e.currentTarget.style.boxShadow='0 12px 32px rgba(0,0,0,0.08)'; }}
    onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 2px 12px rgba(0,0,0,0.04)'; }}>
    <div style={{ width:48, height:48, borderRadius:14, background:`${accent}18`, display:'inline-flex', alignItems:'center', justifyContent:'center', marginBottom:16 }}>
      <Icon style={{ color:accent, fontSize:20 }} />
    </div>
    <h3 style={{ fontWeight:700, color:'#0F172A', fontSize:14, marginBottom:6 }}>{title}</h3>
    {lines.map((l,i) => <p key={i} style={{ color:'#64748b', fontSize:13, lineHeight:1.6 }}>{l}</p>)}
    {href && cta && (
      <a href={href} style={{ display:'inline-flex', alignItems:'center', gap:6, marginTop:10, fontSize:12, fontWeight:700, color:'#fff', background:accent, padding:'6px 14px', borderRadius:8, textDecoration:'none' }}>
        {cta} <FaArrowRight style={{ fontSize:9 }} />
      </a>
    )}
  </motion.div>
);

export default function Contact() {
  return (
    <>
      <Helmet>
        <title>Contact Us | Daksh Cargo Packers & Movers</title>
        <meta name="description" content="Contact Daksh Cargo Packers & Movers in Bengaluru. Call, WhatsApp or email us for a free quote." />
      </Helmet>

      {/* Hero */}
      <div style={{ background:'#0F172A', padding:'80px 24px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, opacity:0.04, backgroundImage:'radial-gradient(circle,#fff 1px,transparent 1px)', backgroundSize:'32px 32px' }} />
        <div style={{ position:'absolute', bottom:0, left:0, width:400, height:400, borderRadius:'50%', background:'radial-gradient(circle,rgba(37,99,235,0.15) 0%,transparent 70%)' }} />
        <div style={{ position:'relative', maxWidth:1280, margin:'0 auto' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14, fontSize:13, color:'#64748b' }}>
            <Link to="/" style={{ color:'#64748b', textDecoration:'none', transition:'color 0.2s' }} onMouseEnter={e=>e.currentTarget.style.color='#fff'} onMouseLeave={e=>e.currentTarget.style.color='#64748b'}>Home</Link>
            <span>/</span><span style={{ color:'#fff', fontWeight:500 }}>Contact</span>
          </div>
          <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} style={{ fontWeight:900, color:'#fff', fontSize:'clamp(2rem,4vw,3.2rem)', marginBottom:10 }}>Get in Touch</motion.h1>
          <motion.p initial={{ opacity:0, y:12 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.1 }} style={{ color:'#94a3b8', fontSize:16, maxWidth:480 }}>
            Have questions? Our team is available 24×7. We'd love to help with your move.
          </motion.p>
        </div>
      </div>

      <section style={{ padding:'64px 24px', background:'#F8FAFC' }}>
        <div style={{ maxWidth:1280, margin:'0 auto' }}>

          {/* Info cards */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:20, marginBottom:56 }}>
            <InfoCard icon={FaPhone} title="Call Us" lines={[CONTACT.phone1Display, CONTACT.phone2Display]} href={`tel:${CONTACT.phone1}`} cta="Call Now" accent="#2563EB" delay={0} />
            <InfoCard icon={FaWhatsapp} title="WhatsApp" lines={[CONTACT.phone1Display,'Instant replies available']} href={CONTACT.whatsapp} cta="Chat Now" accent="#22c55e" delay={0.07} />
            <InfoCard icon={FaEnvelope} title="Email Us" lines={[CONTACT.email]} href={`mailto:${CONTACT.email}`} cta="Send Email" accent="#f97316" delay={0.14} />
            <InfoCard icon={FaMapMarkerAlt} title="Our Office" lines={[CONTACT.address1, CONTACT.address2, CONTACT.city]} href={CONTACT.mapLink} cta="View Map" accent="#7c3aed" delay={0.21} />
            <InfoCard icon={FaClock} title="Business Hours" lines={['Mon–Sat: 8 AM – 8 PM','Sunday: 10 AM – 5 PM']} href={null} cta={null} accent="#0891b2" delay={0.28} />
          </div>

          {/* Form + Map */}
          <div style={{ display:'grid', gridTemplateColumns:'1fr', gap:24 }} className="contact-grid">
            {/* Form */}
            <motion.div initial={{ opacity:0, x:-24 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}
              style={{ background:'#fff', borderRadius:24, border:'1px solid #f1f5f9', boxShadow:'0 4px 24px rgba(0,0,0,0.06)', overflow:'hidden' }}>
              <div style={{ background:'linear-gradient(135deg, #2563EB 0%, #1d4ed8 100%)', padding:'24px 28px' }}>
                <h2 style={{ color:'#fff', fontWeight:900, fontSize:20 }}>Send Us a Message</h2>
                <p style={{ color:'rgba(255,255,255,0.72)', fontSize:13, marginTop:2 }}>We'll reply within 24 hours</p>
              </div>
              <div style={{ padding:'28px' }}><ContactForm /></div>
            </motion.div>

            {/* Side */}
            <motion.div initial={{ opacity:0, x:24 }} whileInView={{ opacity:1, x:0 }} viewport={{ once:true }}
              style={{ display:'flex', flexDirection:'column', gap:20 }}>
              {/* Map placeholder */}
              <div style={{ background:'#fff', borderRadius:20, border:'1px solid #f1f5f9', overflow:'hidden', height:220, position:'relative' }}>
                <img src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=600&q=70" alt="Map" loading="lazy" style={{ width:'100%', height:'100%', objectFit:'cover', opacity:0.25 }} />
                <div style={{ position:'absolute', inset:0, display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', textAlign:'center', padding:16 }}>
                  <FaMapMarkerAlt style={{ color:'#ef4444', fontSize:32, marginBottom:8, animation:'bounce 1.5s infinite' }} />
                  <p style={{ fontWeight:700, color:'#0F172A', fontSize:14 }}>Daksh Cargo Packers &amp; Movers</p>
                  <p style={{ color:'#64748b', fontSize:12, marginTop:2 }}>{CONTACT.address1}, {CONTACT.address2}</p>
                  <p style={{ color:'#64748b', fontSize:12 }}>{CONTACT.city}</p>
                  <a href={CONTACT.mapLink} target="_blank" rel="noopener noreferrer" style={{ marginTop:10, fontSize:12, fontWeight:700, color:'#2563EB', textDecoration:'none' }}>
                    Open in Google Maps →
                  </a>
                </div>
              </div>

              {/* WhatsApp */}
              <div style={{ background:'linear-gradient(135deg,#22c55e,#16a34a)', borderRadius:20, padding:24, color:'#fff' }}>
                <FaWhatsapp style={{ fontSize:36, marginBottom:12, opacity:0.9 }} />
                <h3 style={{ fontWeight:900, fontSize:18, marginBottom:6 }}>Chat on WhatsApp</h3>
                <p style={{ fontSize:13, color:'rgba(255,255,255,0.80)', lineHeight:1.6, marginBottom:16 }}>
                  Get instant replies. Available Mon–Sun, 8 AM to 10 PM.
                </p>
                <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer"
                  style={{ display:'block', textAlign:'center', background:'#fff', color:'#15803d', fontWeight:700, fontSize:14, padding:'12px', borderRadius:12, textDecoration:'none' }}>
                  Start WhatsApp Chat
                </a>
              </div>

              {/* Quick contact */}
              <div style={{ background:'#fff', borderRadius:20, border:'1px solid #f1f5f9', padding:20 }}>
                <h3 style={{ fontWeight:700, color:'#0F172A', fontSize:14, marginBottom:16, textTransform:'uppercase', letterSpacing:'0.06em' }}>Quick Contact</h3>
                <div style={{ display:'flex', flexDirection:'column', gap:10 }}>
                  {[
                    { icon:FaPhone, label:CONTACT.phone1Display, href:`tel:${CONTACT.phone1}`, color:'#2563EB' },
                    { icon:FaPhone, label:CONTACT.phone2Display, href:`tel:${CONTACT.phone2}`, color:'#2563EB' },
                    { icon:FaEnvelope, label:CONTACT.email, href:`mailto:${CONTACT.email}`, color:'#f97316' },
                  ].map((item, i) => (
                    <a key={i} href={item.href} style={{ display:'flex', alignItems:'center', gap:10, textDecoration:'none', color:'#475569', fontSize:13, transition:'color 0.2s' }}
                      onMouseEnter={e=>e.currentTarget.style.color=item.color}
                      onMouseLeave={e=>e.currentTarget.style.color='#475569'}>
                      <div style={{ width:32, height:32, borderRadius:8, background:`${item.color}12`, display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                        <item.icon style={{ color:item.color, fontSize:13 }} />
                      </div>
                      <span style={{ wordBreak:'break-all' }}>{item.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <style>{`
        @keyframes bounce { 0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)} }
        @media(min-width:1024px){ .contact-grid{ grid-template-columns: 3fr 2fr !important; } }
      `}</style>
    </>
  );
}
