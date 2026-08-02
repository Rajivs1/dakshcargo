import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaTruck, FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp,
  FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaLinkedin, FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import { CONTACT } from '../data/contact';

const QUICK = [
  { label:'Home', path:'/' }, { label:'About Us', path:'/about' },
  { label:'Services', path:'/services' }, { label:'Gallery', path:'/gallery' },
  { label:'Blog', path:'/blogs' }, { label:'Contact', path:'/contact' },
  { label:'Track Order', path:'/track-order' }, { label:'Get Quote', path:'/quote' },
];
const SERVICES = [
  { label:'Home Relocation', path:'/services/home-relocation' },
  { label:'Office Relocation', path:'/services/office-relocation' },
  { label:'Car Transport', path:'/services/car-transport' },
  { label:'Bike Transport', path:'/services/bike-transport' },
  { label:'Warehouse Storage', path:'/services/warehouse' },
  { label:'Interstate Moving', path:'/services/interstate-moving' },
  { label:'Local Moving', path:'/services/local-moving' },
  { label:'Loading & Unloading', path:'/services/loading-unloading' },
];
const SOCIALS = [
  { icon:FaFacebook,  href:'#', bg:'#1877f2', label:'Facebook' },
  { icon:FaInstagram, href:'#', bg:'#e1306c', label:'Instagram' },
  { icon:FaTwitter,   href:'#', bg:'#1da1f2', label:'Twitter' },
  { icon:FaYoutube,   href:'#', bg:'#ff0000', label:'YouTube' },
  { icon:FaLinkedin,  href:'#', bg:'#0a66c2', label:'LinkedIn' },
  { icon:FaWhatsapp,  href:CONTACT.whatsapp, bg:'#25d366', label:'WhatsApp' },
];

const ColHead = ({ label, color }) => (
  <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:20 }}>
    <span style={{ width:3, height:18, borderRadius:99, background:color }} />
    <span style={{ color:'#fff', fontWeight:700, fontSize:13, textTransform:'uppercase', letterSpacing:'0.06em' }}>{label}</span>
  </div>
);

const FLink = ({ to, children }) => (
  <li style={{ listStyle:'none', marginBottom:8 }}>
    <Link to={to} style={{ display:'flex', alignItems:'center', gap:6, color:'#94a3b8', fontSize:13, textDecoration:'none', transition:'color 0.2s' }}
      onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.paddingLeft = '4px'; }}
      onMouseLeave={e => { e.currentTarget.style.color = '#94a3b8'; e.currentTarget.style.paddingLeft = '0'; }}>
      <FaArrowRight style={{ fontSize:9, opacity:0.5 }} />{children}
    </Link>
  </li>
);

export default function Footer() {
  const [email, setEmail] = useState('');
  const [done,  setDone]  = useState(false);

  return (
    <footer style={{ background:'#080f1e', color:'#94a3b8', fontFamily:'Poppins, sans-serif' }}>

      {/* ── CTA band ── */}
      <div style={{ background:'linear-gradient(135deg, #2563EB 0%, #1d4ed8 100%)' }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'32px 24px', display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', gap:20 }}>
          <div>
            <h3 style={{ color:'#fff', fontWeight:900, fontSize:20, marginBottom:4 }}>Ready to Move? We're Just a Call Away!</h3>
            <p style={{ color:'rgba(255,255,255,0.72)', fontSize:13 }}>Free quote in 2 minutes. No obligation, no spam.</p>
          </div>
          <div style={{ display:'flex', flexWrap:'wrap', gap:10 }}>
            <a href={`tel:${CONTACT.phone1}`} style={{ display:'flex', alignItems:'center', gap:8, background:'#fff', color:'#2563EB', fontWeight:700, fontSize:13, padding:'11px 22px', borderRadius:10, textDecoration:'none', whiteSpace:'nowrap', boxShadow:'0 4px 14px rgba(0,0,0,0.12)' }}>
              <FaPhone style={{ fontSize:12 }} />{CONTACT.phone1Display}
            </a>
            <Link to="/quote" style={{ display:'flex', alignItems:'center', gap:8, background:'#f97316', color:'#fff', fontWeight:700, fontSize:13, padding:'11px 22px', borderRadius:10, textDecoration:'none', whiteSpace:'nowrap', boxShadow:'0 4px 14px rgba(249,115,22,0.40)' }}>
              <FaArrowRight style={{ fontSize:11 }} />Free Quote
            </Link>
          </div>
        </div>
      </div>

      {/* ── Main grid ── */}
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'64px 24px 48px' }}>
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(200px, 1fr))', gap:40 }}>

          {/* Brand */}
          <div>
            <Link to="/" style={{ display:'flex', alignItems:'center', gap:12, textDecoration:'none', marginBottom:20 }}>
              <div style={{ width:44, height:44, borderRadius:14, background:'linear-gradient(135deg, #2563EB, #1e40af)', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 4px 14px rgba(37,99,235,0.40)' }}>
                <FaTruck style={{ color:'#fff', fontSize:18 }} />
              </div>
              <div>
                <div style={{ fontWeight:900, color:'#fff', fontSize:15, lineHeight:1.2 }}>Daksh Cargo</div>
                <div style={{ fontWeight:600, color:'#60a5fa', fontSize:9, letterSpacing:'0.12em', textTransform:'uppercase' }}>Packers &amp; Movers</div>
              </div>
            </Link>
            <p style={{ fontSize:13, lineHeight:1.75, marginBottom:24, color:'#64748b' }}>
              Bengaluru's trusted packers &amp; movers. Safe, reliable relocation — home, office, or vehicle — across India.
            </p>
            <div style={{ display:'flex', flexDirection:'column', gap:12 }}>
              {[
                { icon:FaPhone,        href:`tel:${CONTACT.phone1}`, label:CONTACT.phone1Display },
                { icon:FaPhone,        href:`tel:${CONTACT.phone2}`, label:CONTACT.phone2Display },
                { icon:FaEnvelope,     href:`mailto:${CONTACT.email}`, label:CONTACT.email },
                { icon:FaMapMarkerAlt, href:CONTACT.mapLink, label:`${CONTACT.address1}, ${CONTACT.address2}, ${CONTACT.city}` },
              ].map((item, i) => (
                <a key={i} href={item.href} target={item.icon===FaMapMarkerAlt?'_blank':'_self'} rel="noopener noreferrer"
                  style={{ display:'flex', alignItems:'flex-start', gap:10, textDecoration:'none', color:'#94a3b8', fontSize:12, transition:'color 0.2s' }}
                  onMouseEnter={e=>e.currentTarget.style.color='#fff'}
                  onMouseLeave={e=>e.currentTarget.style.color='#94a3b8'}>
                  <div style={{ width:28, height:28, borderRadius:8, background:'rgba(255,255,255,0.06)', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0, marginTop:1 }}>
                    <item.icon style={{ color:'#60a5fa', fontSize:10 }} />
                  </div>
                  <span style={{ lineHeight:1.5 }}>{item.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <ColHead label="Quick Links" color="#3b82f6" />
            <ul style={{ padding:0, margin:0 }}>{QUICK.map(l => <FLink key={l.label} to={l.path}>{l.label}</FLink>)}</ul>
          </div>

          {/* Services */}
          <div>
            <ColHead label="Our Services" color="#f97316" />
            <ul style={{ padding:0, margin:0 }}>{SERVICES.map(l => <FLink key={l.label} to={l.path}>{l.label}</FLink>)}</ul>
          </div>

          {/* Newsletter */}
          <div>
            <ColHead label="Stay Updated" color="#22c55e" />
            <p style={{ fontSize:13, lineHeight:1.7, marginBottom:16, color:'#64748b' }}>
              Moving tips, guides and exclusive offers in your inbox.
            </p>
            {done ? (
              <motion.div initial={{ scale:0.9, opacity:0 }} animate={{ scale:1, opacity:1 }}
                style={{ display:'flex', alignItems:'center', gap:8, color:'#4ade80', fontSize:13, background:'rgba(74,222,128,0.08)', border:'1px solid rgba(74,222,128,0.20)', borderRadius:12, padding:'12px 16px', marginBottom:20 }}>
                <FaCheckCircle />Subscribed! Thanks 🎉
              </motion.div>
            ) : (
              <form onSubmit={e=>{ e.preventDefault(); if(email.trim()){ setDone(true); }}} style={{ marginBottom:20 }}>
                <input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="your@email.com" required
                  style={{ width:'100%', background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.12)', borderRadius:10, padding:'10px 14px', color:'#fff', fontSize:13, outline:'none', marginBottom:8, fontFamily:'inherit' }} />
                <button type="submit" style={{ width:'100%', background:'#2563EB', color:'#fff', border:'none', borderRadius:10, padding:'10px', fontSize:13, fontWeight:700, cursor:'pointer', fontFamily:'inherit', display:'flex', alignItems:'center', justifyContent:'center', gap:6 }}>
                  Subscribe <FaArrowRight style={{ fontSize:10 }} />
                </button>
              </form>
            )}
            {/* Socials */}
            <p style={{ color:'#fff', fontSize:11, fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:12 }}>Follow Us</p>
            <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginBottom:20 }}>
              {SOCIALS.map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                  style={{ width:36, height:36, borderRadius:10, background:'rgba(255,255,255,0.06)', border:'1px solid rgba(255,255,255,0.10)', display:'flex', alignItems:'center', justifyContent:'center', color:'#94a3b8', textDecoration:'none', transition:'all 0.2s' }}
                  onMouseEnter={e=>{ e.currentTarget.style.background=s.bg; e.currentTarget.style.color='#fff'; e.currentTarget.style.borderColor=s.bg; e.currentTarget.style.transform='scale(1.12)'; }}
                  onMouseLeave={e=>{ e.currentTarget.style.background='rgba(255,255,255,0.06)'; e.currentTarget.style.color='#94a3b8'; e.currentTarget.style.borderColor='rgba(255,255,255,0.10)'; e.currentTarget.style.transform='scale(1)'; }}>
                  <s.icon style={{ fontSize:14 }} />
                </a>
              ))}
            </div>
            <div style={{ display:'flex', gap:8 }}>
              {['📱 App Store', '🤖 Play Store'].map(t => (
                <div key={t} style={{ flex:1, background:'rgba(255,255,255,0.05)', border:'1px solid rgba(255,255,255,0.08)', borderRadius:10, padding:'8px', fontSize:11, textAlign:'center', color:'#64748b', cursor:'pointer' }}>{t}</div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom ── */}
      <div style={{ borderTop:'1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ maxWidth:1280, margin:'0 auto', padding:'18px 24px', display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', gap:12 }}>
          <p style={{ fontSize:12, color:'#475569' }}>© {new Date().getFullYear()} Daksh Cargo Packers &amp; Movers. All rights reserved.</p>
          <div style={{ display:'flex', gap:16, fontSize:12, color:'#475569' }}>
            {['Privacy Policy', 'Terms of Service', 'Sitemap'].map((t, i, arr) => (
              <span key={t} style={{ display:'flex', alignItems:'center', gap:16 }}>
                <Link to={`/${t.toLowerCase().replace(/\s/g,'-')}`} style={{ color:'#475569', textDecoration:'none', transition:'color 0.2s' }}
                  onMouseEnter={e=>e.currentTarget.style.color='#fff'}
                  onMouseLeave={e=>e.currentTarget.style.color='#475569'}>{t}</Link>
                {i < arr.length-1 && <span style={{ color:'#1e293b' }}>·</span>}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
