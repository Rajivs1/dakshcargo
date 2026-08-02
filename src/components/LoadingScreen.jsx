import { motion } from 'framer-motion';
import { FaTruck } from 'react-icons/fa';

export default function LoadingScreen() {
  return (
    <div style={{ position:'fixed', inset:0, background:'#0F172A', display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', zIndex:99999 }}>
      {/* Logo */}
      <motion.div initial={{ x:-80, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration:0.8, ease:'easeOut' }}
        style={{ display:'flex', alignItems:'center', gap:14, marginBottom:40 }}>
        <div style={{ width:64, height:64, borderRadius:20, background:'linear-gradient(135deg,#2563EB,#1e40af)', display:'flex', alignItems:'center', justifyContent:'center', boxShadow:'0 12px 36px rgba(37,99,235,0.50)' }}>
          <FaTruck style={{ color:'#fff', fontSize:28 }} />
        </div>
        <div>
          <div style={{ fontWeight:900, color:'#fff', fontSize:24, lineHeight:1.1 }}>Daksh Cargo</div>
          <div style={{ fontWeight:600, color:'#60a5fa', fontSize:11, letterSpacing:'0.12em', textTransform:'uppercase' }}>Packers &amp; Movers</div>
        </div>
      </motion.div>

      {/* Progress bar */}
      <div style={{ width:260, height:4, background:'rgba(255,255,255,0.10)', borderRadius:99, overflow:'hidden', marginBottom:20 }}>
        <motion.div initial={{ width:'0%' }} animate={{ width:'100%' }} transition={{ duration:1.8, ease:'easeInOut' }}
          style={{ height:'100%', background:'linear-gradient(90deg,#2563EB,#f97316)', borderRadius:99 }} />
      </div>

      <motion.p initial={{ opacity:0 }} animate={{ opacity:1 }} transition={{ delay:0.5 }}
        style={{ color:'#64748b', fontSize:13 }}>Loading your journey…</motion.p>

      <div style={{ display:'flex', gap:8, marginTop:16 }}>
        {[0,1,2].map(i => (
          <motion.div key={i} style={{ width:8, height:8, borderRadius:'50%', background:'#2563EB' }}
            animate={{ y:[0,-10,0], opacity:[0.4,1,0.4] }}
            transition={{ duration:1, delay:i*0.2, repeat:Infinity }} />
        ))}
      </div>
    </div>
  );
}
