import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTruck, FaBars, FaTimes, FaPhone, FaWhatsapp, FaChevronDown, FaMapMarkerAlt } from 'react-icons/fa';
import { MdTrackChanges } from 'react-icons/md';

const NAV = [
  { label:'Home', path:'/' },
  { label:'Services', path:'/services', children:[
    { label:'🏠 Home Relocation',  path:'/services/home-relocation' },
    { label:'🏢 Office Relocation',path:'/services/office-relocation' },
    { label:'🚗 Car Transport',    path:'/services/car-transport' },
    { label:'🏍️ Bike Transport',  path:'/services/bike-transport' },
    { label:'🏭 Warehouse Storage',path:'/services/warehouse' },
    { label:'🗺️ Interstate Moving',path:'/services/interstate-moving' },
  ]},
  { label:'About',   path:'/about' },
  { label:'Gallery', path:'/gallery' },
  { label:'Blogs',   path:'/blogs' },
  { label:'Contact', path:'/contact' },
];

export default function Navbar() {
  const [scrolled,   setScrolled]   = useState(false);
  const [open,       setOpen]       = useState(false);
  const [dropdown,   setDropdown]   = useState(null);
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);
  useEffect(() => { setOpen(false); setDropdown(null); }, [location]);

  const isActive = path => path === '/' ? location.pathname === '/' : location.pathname.startsWith(path);

  const navbarStyle = {
    position:'sticky', top:0, zIndex:50, width:'100%',
    transition:'all 0.3s ease',
    background: scrolled ? '#fff' : 'rgba(255,255,255,0.97)',
    backdropFilter: 'blur(16px)',
    boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.09)' : '0 1px 0 #e2e8f0',
  };

  return (
    <>
      {/* Top bar */}
      <div style={{background:'#0F172A', display:'none'}} className="md-topbar">
        <div style={{maxWidth:1280, margin:'0 auto', padding:'0 24px', display:'flex', justifyContent:'space-between', alignItems:'center', height:36}}>
          <div style={{display:'flex', gap:20}}>
            <a href="tel:+919876543210" style={{display:'flex', alignItems:'center', gap:6, color:'#94a3b8', fontSize:12, textDecoration:'none', transition:'color 0.2s'}}
              onMouseEnter={e=>e.currentTarget.style.color='#fff'} onMouseLeave={e=>e.currentTarget.style.color='#94a3b8'}>
              <FaPhone style={{color:'#f97316', fontSize:10}} /> +91 98765 43210
            </a>
            <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer"
              style={{display:'flex', alignItems:'center', gap:6, color:'#94a3b8', fontSize:12, textDecoration:'none', transition:'color 0.2s'}}
              onMouseEnter={e=>e.currentTarget.style.color='#fff'} onMouseLeave={e=>e.currentTarget.style.color='#94a3b8'}>
              <FaWhatsapp style={{color:'#4ade80', fontSize:10}} /> WhatsApp
            </a>
          </div>
          <div style={{display:'flex', gap:20, color:'#94a3b8', fontSize:12}}>
            <span style={{display:'flex', alignItems:'center', gap:5}}>
              <FaMapMarkerAlt style={{color:'#f97316', fontSize:10}} /> 50+ Cities
            </span>
            <span>Mon–Sat 8AM–8PM</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <motion.nav initial={{y:-70}} animate={{y:0}} transition={{duration:0.4}} style={navbarStyle}>
        <div style={{maxWidth:1280, margin:'0 auto', padding:'0 24px', display:'flex', alignItems:'center', justifyContent:'space-between', height:64}}>

          {/* Logo */}
          <Link to="/" style={{display:'flex', alignItems:'center', gap:12, textDecoration:'none', flexShrink:0}}>
            <div style={{
              width:40, height:40, borderRadius:12, flexShrink:0,
              background:'linear-gradient(135deg, #2563EB 0%, #1e40af 100%)',
              display:'flex', alignItems:'center', justifyContent:'center',
              boxShadow:'0 4px 14px rgba(37,99,235,0.35)',
            }}>
              <FaTruck style={{color:'#fff', fontSize:16}} />
            </div>
            <div>
              <div style={{fontWeight:900, color:'#0F172A', fontSize:15, lineHeight:1.2, letterSpacing:'-0.01em'}}>Daksh Cargo</div>
              <div style={{fontWeight:600, color:'#2563EB', fontSize:9, letterSpacing:'0.12em', textTransform:'uppercase'}}>Packers &amp; Movers</div>
            </div>
          </Link>

          {/* Desktop links */}
          <div style={{display:'flex', alignItems:'center', gap:2}} className="desktop-nav">
            {NAV.map(link => (
              <div key={link.label} style={{position:'relative'}}
                onMouseEnter={() => link.children && setDropdown(link.label)}
                onMouseLeave={() => setDropdown(null)}>
                <Link to={link.path} style={{
                  display:'flex', alignItems:'center', gap:4,
                  padding:'8px 14px', borderRadius:10, textDecoration:'none',
                  fontSize:14, fontWeight:600, transition:'all 0.18s',
                  color: isActive(link.path) ? '#2563EB' : '#475569',
                  background: isActive(link.path) ? '#eff6ff' : 'transparent',
                }}
                onMouseEnter={e=>{ if(!isActive(link.path)){ e.currentTarget.style.color='#2563EB'; e.currentTarget.style.background='#f8faff'; }}}
                onMouseLeave={e=>{ if(!isActive(link.path)){ e.currentTarget.style.color='#475569'; e.currentTarget.style.background='transparent'; }}}>
                  {link.label}
                  {link.children && (
                    <FaChevronDown style={{fontSize:9, transition:'transform 0.2s', transform: dropdown===link.label ? 'rotate(180deg)':'rotate(0)'}} />
                  )}
                </Link>
                {link.children && (
                  <AnimatePresence>
                    {dropdown === link.label && (
                      <motion.div
                        initial={{opacity:0,y:6,scale:0.97}} animate={{opacity:1,y:0,scale:1}}
                        exit={{opacity:0,y:6,scale:0.97}} transition={{duration:0.14}}
                        style={{
                          position:'absolute', top:'100%', left:0, marginTop:6,
                          width:220, background:'#fff', borderRadius:16,
                          boxShadow:'0 20px 60px rgba(0,0,0,0.12)',
                          border:'1px solid #f1f5f9', overflow:'hidden', padding:'6px 0',
                        }}>
                        {link.children.map(c => (
                          <Link key={c.path} to={c.path} style={{
                            display:'block', padding:'10px 16px', fontSize:13,
                            color:'#475569', textDecoration:'none', transition:'all 0.15s',
                          }}
                          onMouseEnter={e=>{ e.currentTarget.style.background='#eff6ff'; e.currentTarget.style.color='#2563EB'; }}
                          onMouseLeave={e=>{ e.currentTarget.style.background='transparent'; e.currentTarget.style.color='#475569'; }}>
                            {c.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div style={{display:'flex', alignItems:'center', gap:8, flexShrink:0}} className="desktop-ctas">
            <Link to="/track-order" style={{
              display:'flex', alignItems:'center', gap:6, fontSize:13, fontWeight:600,
              color:'#475569', padding:'8px 14px', borderRadius:10,
              border:'1.5px solid #e2e8f0', textDecoration:'none', transition:'all 0.18s',
            }}
            onMouseEnter={e=>{ e.currentTarget.style.borderColor='#0F172A'; e.currentTarget.style.color='#0F172A'; }}
            onMouseLeave={e=>{ e.currentTarget.style.borderColor='#e2e8f0'; e.currentTarget.style.color='#475569'; }}>
              <MdTrackChanges style={{fontSize:16}} /> Track
            </Link>
            <Link to="/quote" style={{
              display:'flex', alignItems:'center', gap:6, fontSize:13, fontWeight:700,
              background:'#f97316', color:'#fff', padding:'9px 18px', borderRadius:10,
              textDecoration:'none', transition:'all 0.18s',
              boxShadow:'0 4px 14px rgba(249,115,22,0.35)',
            }}
            onMouseEnter={e=>{ e.currentTarget.style.background='#ea6c07'; e.currentTarget.style.transform='scale(1.04)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.background='#f97316'; e.currentTarget.style.transform='scale(1)'; }}>
              Free Quote
            </Link>
            <Link to="/book-now" style={{
              display:'flex', alignItems:'center', gap:6, fontSize:13, fontWeight:700,
              background:'#2563EB', color:'#fff', padding:'9px 18px', borderRadius:10,
              textDecoration:'none', transition:'all 0.18s',
              boxShadow:'0 4px 14px rgba(37,99,235,0.35)',
            }}
            onMouseEnter={e=>{ e.currentTarget.style.background='#1d4ed8'; e.currentTarget.style.transform='scale(1.04)'; }}
            onMouseLeave={e=>{ e.currentTarget.style.background='#2563EB'; e.currentTarget.style.transform='scale(1)'; }}>
              Book Move
            </Link>
          </div>

          {/* Hamburger */}
          <button
            onClick={() => setOpen(!open)}
            style={{
              width:40, height:40, borderRadius:10, border:'none', background:'transparent',
              display:'none', alignItems:'center', justifyContent:'center',
              color:'#475569', cursor:'pointer', flexShrink:0,
            }}
            className="hamburger"
            aria-label={open ? 'Close menu' : 'Open menu'}>
            {open ? <FaTimes size={16} /> : <FaBars size={16} />}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{opacity:0,height:0}} animate={{opacity:1,height:'auto'}}
              exit={{opacity:0,height:0}} transition={{duration:0.28}}
              style={{overflow:'hidden', borderTop:'1px solid #f1f5f9', background:'#fff'}}>
              <nav style={{padding:'16px'}}>
                {NAV.map(link => (
                  <div key={link.label}>
                    <Link to={link.path} style={{
                      display:'block', padding:'10px 14px', borderRadius:10,
                      fontSize:14, fontWeight:600, textDecoration:'none',
                      color: isActive(link.path) ? '#2563EB' : '#475569',
                      background: isActive(link.path) ? '#eff6ff' : 'transparent',
                      marginBottom:2,
                    }}>
                      {link.label}
                    </Link>
                    {link.children && (
                      <div style={{paddingLeft:16, display:'grid', gridTemplateColumns:'1fr 1fr', gap:2, marginBottom:4}}>
                        {link.children.map(c => (
                          <Link key={c.path} to={c.path} style={{
                            display:'block', padding:'8px 12px', borderRadius:8,
                            fontSize:12, color:'#64748b', textDecoration:'none',
                          }}>
                            {c.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <div style={{marginTop:12, display:'flex', flexDirection:'column', gap:8}}>
                  <Link to="/track-order" style={{
                    display:'flex', alignItems:'center', justifyContent:'center', gap:8,
                    padding:'12px', borderRadius:10, border:'2px solid #0F172A',
                    fontSize:13, fontWeight:700, color:'#0F172A', textDecoration:'none',
                  }}><MdTrackChanges /> Track Order</Link>
                  <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:8}}>
                    <Link to="/quote" style={{display:'flex',alignItems:'center',justifyContent:'center',padding:'12px',borderRadius:10,background:'#f97316',color:'#fff',fontSize:13,fontWeight:700,textDecoration:'none'}}>Free Quote</Link>
                    <Link to="/book-now" style={{display:'flex',alignItems:'center',justifyContent:'center',padding:'12px',borderRadius:10,background:'#2563EB',color:'#fff',fontSize:13,fontWeight:700,textDecoration:'none'}}>Book Move</Link>
                  </div>
                  <a href="tel:+919876543210" style={{display:'flex',alignItems:'center',justifyContent:'center',gap:8,padding:'12px',borderRadius:10,background:'#f8fafc',fontSize:13,fontWeight:600,color:'#475569',textDecoration:'none'}}>
                    <FaPhone style={{color:'#22c55e',fontSize:12}} /> +91 98765 43210
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Responsive visibility */}
      <style>{`
        .md-topbar { display: none !important; }
        @media (min-width: 768px) { .md-topbar { display: block !important; } }
        .desktop-nav, .desktop-ctas { display: none !important; }
        @media (min-width: 1024px) { .desktop-nav, .desktop-ctas { display: flex !important; } .hamburger { display: none !important; } }
        @media (max-width: 1023px) { .hamburger { display: flex !important; } }
      `}</style>
    </>
  );
}
