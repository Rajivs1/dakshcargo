import { motion } from 'framer-motion';
import { FaShieldAlt, FaMoneyBillWave, FaMapMarkerAlt, FaUmbrella, FaHeadset, FaUserTie, FaBox, FaBolt } from 'react-icons/fa';

const FEATURES = [
  { icon:FaShieldAlt,     title:'Verified Team',      desc:'Background-checked pros with photo ID & certification on every move.',        accent:'#3b82f6', bg:'rgba(59,130,246,0.12)' },
  { icon:FaMoneyBillWave, title:'Affordable Pricing',  desc:'Transparent quotes, zero hidden charges. We match any genuine competitor.',   accent:'#22c55e', bg:'rgba(34,197,94,0.12)'  },
  { icon:FaMapMarkerAlt,  title:'Live GPS Tracking',   desc:'Track your shipment in real-time from pickup to doorstep delivery.',          accent:'#f97316', bg:'rgba(249,115,22,0.12)' },
  { icon:FaUmbrella,      title:'Full Insurance',      desc:'Transit insurance covering 100% of declared goods value.',                    accent:'#a855f7', bg:'rgba(168,85,247,0.12)' },
  { icon:FaHeadset,       title:'24×7 Support',        desc:'Round-the-clock care via call, WhatsApp & live chat. Always available.',     accent:'#ec4899', bg:'rgba(236,72,153,0.12)' },
  { icon:FaUserTie,       title:'Expert Staff',        desc:'10+ years of experience. 5,000+ successful moves and counting.',             accent:'#6366f1', bg:'rgba(99,102,241,0.12)' },
  { icon:FaBox,           title:'Safe Packing',        desc:'Premium bubble wrap, foam, HR boxes and custom crating for fragile items.',  accent:'#eab308', bg:'rgba(234,179,8,0.12)'  },
  { icon:FaBolt,          title:'Fast Delivery',       desc:'Route-optimised dispatch with dedicated trucks for on-time arrival.',        accent:'#ef4444', bg:'rgba(239,68,68,0.12)'  },
];

export default function WhyChooseUs() {
  return (
    <section style={{padding:'80px 0', background:'#0F172A', position:'relative', overflow:'hidden'}}>
      {/* ambient glows */}
      <div aria-hidden="true" style={{position:'absolute', inset:0, pointerEvents:'none'}}>
        <div style={{position:'absolute', top:'-10%', left:'-5%', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle, rgba(37,99,235,0.14) 0%, transparent 70%)'}} />
        <div style={{position:'absolute', bottom:'-10%', right:'-5%', width:500, height:500, borderRadius:'50%', background:'radial-gradient(circle, rgba(249,115,22,0.10) 0%, transparent 70%)'}} />
        <div style={{position:'absolute', inset:0, opacity:0.03, backgroundImage:'radial-gradient(circle, #fff 1px, transparent 1px)', backgroundSize:'36px 36px'}} />
      </div>

      <div style={{position:'relative', maxWidth:1280, margin:'0 auto', padding:'0 24px'}}>

        {/* Heading */}
        <div style={{textAlign:'center', maxWidth:600, margin:'0 auto 56px'}}>
          <span style={{
            display:'inline-flex', alignItems:'center', gap:8,
            background:'rgba(255,255,255,0.10)', border:'1px solid rgba(255,255,255,0.18)',
            color:'rgba(255,255,255,0.85)', borderRadius:99,
            padding:'6px 16px', fontSize:11, fontWeight:700,
            letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:16,
          }}>
            <span style={{width:6, height:6, borderRadius:'50%', background:'#f97316'}} />
            Why Daksh Cargo
          </span>
          <h2 style={{fontSize:'clamp(1.7rem,3vw,2.4rem)', fontWeight:900, color:'#fff', lineHeight:1.2, marginBottom:12}}>
            Why 5,000+ Customers Trust Us
          </h2>
          <p style={{color:'#94a3b8', fontSize:16, lineHeight:1.7}}>
            Technology, experience, and genuine care — combined to deliver India's most reliable relocation service.
          </p>
        </div>

        {/* Cards grid */}
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(240px,1fr))', gap:20}}>
          {FEATURES.map((f, i) => (
            <motion.div key={f.title}
              initial={{opacity:0,y:28}} whileInView={{opacity:1,y:0}}
              transition={{duration:0.45, delay:i*0.06}} viewport={{once:true}}
              style={{
                background:'rgba(255,255,255,0.05)',
                border:'1px solid rgba(255,255,255,0.10)',
                borderRadius:20, padding:24,
                transition:'background 0.25s ease, border-color 0.25s ease, transform 0.25s ease',
                cursor:'default',
              }}
              onMouseEnter={e=>{
                e.currentTarget.style.background='rgba(255,255,255,0.09)';
                e.currentTarget.style.borderColor='rgba(255,255,255,0.20)';
                e.currentTarget.style.transform='translateY(-6px)';
              }}
              onMouseLeave={e=>{
                e.currentTarget.style.background='rgba(255,255,255,0.05)';
                e.currentTarget.style.borderColor='rgba(255,255,255,0.10)';
                e.currentTarget.style.transform='none';
              }}>
              <div style={{
                width:48, height:48, borderRadius:14,
                background:f.bg, display:'inline-flex',
                alignItems:'center', justifyContent:'center', marginBottom:16,
              }}>
                <f.icon style={{color:f.accent, fontSize:20}} />
              </div>
              <h3 style={{color:'#fff', fontWeight:700, fontSize:15, marginBottom:8}}>{f.title}</h3>
              <p style={{color:'#94a3b8', fontSize:13, lineHeight:1.65}}>{f.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA banner */}
        <motion.div
          initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:0.4}}
          style={{
            marginTop:56, borderRadius:20, padding:'36px 40px', overflow:'hidden',
            background:'linear-gradient(135deg, #2563EB 0%, #1d4ed8 100%)',
            display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', gap:24,
            boxShadow:'0 20px 60px rgba(37,99,235,0.35)',
          }}>
          <div>
            <h3 style={{color:'#fff', fontWeight:900, fontSize:22, marginBottom:6}}>
              Ready to Move? Get a Free Quote in 2 Minutes!
            </h3>
            <p style={{color:'rgba(255,255,255,0.72)', fontSize:14}}>No commitment. No spam. Just an honest estimate.</p>
          </div>
          <div style={{display:'flex', gap:12, flexWrap:'wrap'}}>
            <a href="tel:+919876543210" style={{
              display:'inline-flex', alignItems:'center', gap:8,
              background:'#fff', color:'#2563EB', fontWeight:700, fontSize:14,
              padding:'11px 24px', borderRadius:12, whiteSpace:'nowrap',
              boxShadow:'0 4px 16px rgba(0,0,0,0.12)', transition:'background 0.2s',
            }}
            onMouseEnter={e=>e.currentTarget.style.background='#eff6ff'}
            onMouseLeave={e=>e.currentTarget.style.background='#fff'}>
              📞 Call Now
            </a>
            <a href="/quote" style={{
              display:'inline-flex', alignItems:'center', gap:8,
              background:'#f97316', color:'#fff', fontWeight:700, fontSize:14,
              padding:'11px 24px', borderRadius:12, whiteSpace:'nowrap',
              boxShadow:'0 4px 16px rgba(249,115,22,0.40)', transition:'background 0.2s',
            }}
            onMouseEnter={e=>e.currentTarget.style.background='#ea6c07'}
            onMouseLeave={e=>e.currentTarget.style.background='#f97316'}>
              Get Free Quote →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
