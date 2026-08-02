import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaHome, FaTruck, FaArrowRight } from 'react-icons/fa';

export default function NotFound() {
  return (
    <div style={{ minHeight:'100vh', background:'#F8FAFC', display:'flex', alignItems:'center', justifyContent:'center', padding:24 }}>
      <div style={{ textAlign:'center', maxWidth:560 }}>
        <motion.div animate={{ x:[-8,8,-8] }} transition={{ duration:3, repeat:Infinity, ease:'easeInOut' }} style={{ fontSize:72, marginBottom:8 }}>🚚</motion.div>

        <motion.div initial={{ scale:0 }} animate={{ scale:1 }} transition={{ type:'spring', bounce:0.5 }}
          style={{ fontSize:'clamp(6rem,18vw,10rem)', fontWeight:900, lineHeight:1, background:'linear-gradient(135deg,#2563EB,#f97316)', WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent', backgroundClip:'text', marginBottom:16 }}>
          404
        </motion.div>

        <motion.h1 initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.3 }}
          style={{ fontWeight:900, color:'#0F172A', fontSize:'clamp(1.2rem,3vw,1.8rem)', marginBottom:10 }}>
          This Page Got Lost in Transit!
        </motion.h1>
        <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.4 }}
          style={{ color:'#64748b', fontSize:16, marginBottom:32, lineHeight:1.7 }}>
          The page you're looking for couldn't be found. It may have moved or been removed.
        </motion.p>

        <motion.div initial={{ opacity:0, y:16 }} animate={{ opacity:1, y:0 }} transition={{ delay:0.5 }}
          style={{ display:'flex', flexWrap:'wrap', gap:12, justifyContent:'center', marginBottom:32 }}>
          <Link to="/" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'#2563EB', color:'#fff', fontWeight:700, fontSize:14, padding:'13px 28px', borderRadius:12, textDecoration:'none', boxShadow:'0 6px 20px rgba(37,99,235,0.35)' }}>
            <FaHome />Back to Home
          </Link>
          <Link to="/services" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'#fff', color:'#0F172A', fontWeight:700, fontSize:14, padding:'13px 28px', borderRadius:12, textDecoration:'none', border:'2px solid #0F172A' }}>
            <FaTruck />Our Services
          </Link>
          <Link to="/quote" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'#f97316', color:'#fff', fontWeight:700, fontSize:14, padding:'13px 28px', borderRadius:12, textDecoration:'none', boxShadow:'0 6px 20px rgba(249,115,22,0.35)' }}>
            Get Free Quote <FaArrowRight />
          </Link>
        </motion.div>

        {/* Quick links */}
        <div style={{ background:'#fff', borderRadius:20, border:'1px solid #f1f5f9', padding:'20px 24px' }}>
          <p style={{ color:'#94a3b8', fontSize:13, marginBottom:12 }}>You might be looking for:</p>
          <div style={{ display:'flex', flexWrap:'wrap', gap:8, justifyContent:'center' }}>
            {[['Get Quote','/quote'],['Book Move','/book-now'],['Track Order','/track-order'],['Gallery','/gallery'],['Blog','/blogs'],['Contact','/contact']].map(([l,p]) => (
              <Link key={l} to={p} style={{ fontSize:12, fontWeight:600, color:'#2563EB', background:'#eff6ff', padding:'6px 14px', borderRadius:99, textDecoration:'none', transition:'background 0.2s' }}
                onMouseEnter={e=>e.currentTarget.style.background='#dbeafe'}
                onMouseLeave={e=>e.currentTarget.style.background='#eff6ff'}>{l}</Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
