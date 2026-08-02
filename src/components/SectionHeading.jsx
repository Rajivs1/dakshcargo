import { motion } from 'framer-motion';

export default function SectionHeading({ badge, title, subtitle, centered = true, light = false }) {
  return (
    <div style={{ textAlign: centered ? 'center' : 'left', maxWidth: 560, margin: centered ? '0 auto' : '0' }}>
      {badge && (
        <motion.span
          initial={{ opacity:0, y:10 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:0.4 }}
          style={{
            display:'inline-flex', alignItems:'center', gap:8,
            background: light ? 'rgba(255,255,255,0.10)' : '#eff6ff',
            border: light ? '1px solid rgba(255,255,255,0.18)' : 'none',
            color: light ? 'rgba(255,255,255,0.85)' : '#2563EB',
            borderRadius:99, padding:'6px 16px',
            fontSize:11, fontWeight:700,
            letterSpacing:'0.08em', textTransform:'uppercase',
            marginBottom:16,
          }}>
          <span style={{ width:6, height:6, borderRadius:'50%', background: light ? '#f97316' : '#2563EB' }} />
          {badge}
        </motion.span>
      )}
      <motion.h2
        initial={{ opacity:0, y:14 }} whileInView={{ opacity:1, y:0 }}
        viewport={{ once:true }} transition={{ duration:0.5, delay:0.1 }}
        style={{
          fontSize:'clamp(1.65rem, 3vw, 2.35rem)',
          fontWeight:900, lineHeight:1.2, marginBottom:12,
          color: light ? '#fff' : '#0F172A',
        }}>
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity:0, y:10 }} whileInView={{ opacity:1, y:0 }}
          viewport={{ once:true }} transition={{ duration:0.5, delay:0.2 }}
          style={{ fontSize:16, lineHeight:1.7, color: light ? '#94a3b8' : '#64748b' }}>
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
