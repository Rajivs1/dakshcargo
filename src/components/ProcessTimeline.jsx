import { motion } from 'framer-motion';
import { FaFileAlt, FaSearchLocation, FaBoxOpen, FaTruck, FaHome, FaCheckCircle } from 'react-icons/fa';
import SectionHeading from './SectionHeading';

const STEPS = [
  { id:1, icon:FaFileAlt,        title:'Request Quote',  desc:'Fill our quick form or call us — instant estimate in minutes.',     color:'#2563EB', light:'rgba(37,99,235,0.12)'   },
  { id:2, icon:FaSearchLocation, title:'Free Survey',    desc:'Expert visits for detailed inventory and final pricing.',            color:'#7c3aed', light:'rgba(124,58,237,0.12)' },
  { id:3, icon:FaBoxOpen,        title:'Packing',        desc:'Premium bubble wrap, foam & HR boxes for every item.',              color:'#f97316', light:'rgba(249,115,22,0.12)'  },
  { id:4, icon:FaTruck,          title:'Transport',      desc:'GPS-tracked dedicated trucks dispatched on your date.',             color:'#e11d48', light:'rgba(225,29,72,0.12)'   },
  { id:5, icon:FaHome,           title:'Delivery',       desc:'Goods delivered safely to your new address — on time.',            color:'#6366f1', light:'rgba(99,102,241,0.12)'  },
  { id:6, icon:FaCheckCircle,    title:'Unpacking',      desc:'We unpack & arrange so you can settle in immediately.',            color:'#16a34a', light:'rgba(22,163,74,0.12)'   },
];

export default function ProcessTimeline() {
  return (
    <section style={{padding:'80px 0', background:'#fff'}}>
      <div style={{maxWidth:1280, margin:'0 auto', padding:'0 24px'}}>
        <SectionHeading
          badge="How It Works"
          title="Your Move in 6 Simple Steps"
          subtitle="We've streamlined every stage — so you can sit back while we handle everything."
        />

        {/* Desktop */}
        <div style={{marginTop:64, position:'relative'}} className="timeline-desktop">
          {/* Track line */}
          <div style={{position:'absolute', top:52, left:40, right:40, height:2, background:'#f1f5f9'}}>
            <motion.div
              initial={{width:'0%'}} whileInView={{width:'100%'}} viewport={{once:true}}
              transition={{duration:1.8, ease:'easeInOut', delay:0.2}}
              style={{height:'100%', background:'linear-gradient(90deg, #2563EB, #f97316, #16a34a)'}} />
          </div>
          <div style={{display:'grid', gridTemplateColumns:'repeat(6, 1fr)', gap:16, position:'relative'}}>
            {STEPS.map((step, i) => (
              <motion.div key={step.id}
                initial={{opacity:0,y:36}} whileInView={{opacity:1,y:0}}
                transition={{duration:0.5, delay:i*0.12}} viewport={{once:true}}
                style={{display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center'}}
                onMouseEnter={e=>e.currentTarget.querySelector('.step-box').style.transform='scale(1.12)'}
                onMouseLeave={e=>e.currentTarget.querySelector('.step-box').style.transform='scale(1)'}>
                <div className="step-box" style={{
                  width:104, height:104, borderRadius:28,
                  background:step.light, border:`2px solid ${step.color}22`,
                  display:'flex', flexDirection:'column', alignItems:'center',
                  justifyContent:'center', marginBottom:20, zIndex:1,
                  transition:'transform 0.28s ease',
                  boxShadow:`0 8px 24px ${step.color}22`,
                }}>
                  <step.icon style={{color:step.color, fontSize:26, marginBottom:4}} />
                  <span style={{color:step.color, fontSize:10, fontWeight:700, letterSpacing:'0.06em'}}>
                    STEP {step.id}
                  </span>
                </div>
                <h3 style={{fontWeight:800, color:'#0F172A', fontSize:13, marginBottom:6}}>{step.title}</h3>
                <p style={{color:'#94a3b8', fontSize:11, lineHeight:1.6}}>{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile vertical */}
        <div style={{marginTop:40}} className="timeline-mobile">
          {STEPS.map((step, i) => (
            <motion.div key={step.id}
              initial={{opacity:0,x:-24}} whileInView={{opacity:1,x:0}}
              transition={{duration:0.45, delay:i*0.09}} viewport={{once:true}}
              style={{display:'flex', gap:16, paddingBottom:i<STEPS.length-1?32:0, position:'relative'}}>
              {i < STEPS.length-1 && (
                <div style={{
                  position:'absolute', left:22, top:44, bottom:0,
                  width:2, background:'#f1f5f9',
                }} />
              )}
              <div style={{
                width:44, height:44, borderRadius:14, flexShrink:0,
                background:step.light, display:'flex', alignItems:'center',
                justifyContent:'center', zIndex:1,
                boxShadow:`0 4px 14px ${step.color}22`,
              }}>
                <step.icon style={{color:step.color, fontSize:18}} />
              </div>
              <div style={{paddingTop:4}}>
                <span style={{fontSize:10, fontWeight:700, color:step.color, letterSpacing:'0.08em', display:'block', marginBottom:3}}>
                  STEP {step.id}
                </span>
                <h3 style={{fontWeight:800, color:'#0F172A', fontSize:15, marginBottom:4}}>{step.title}</h3>
                <p style={{color:'#64748b', fontSize:13, lineHeight:1.65}}>{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div style={{textAlign:'center', marginTop:56}}>
          <a href="/quote" style={{
            display:'inline-flex', alignItems:'center', gap:8,
            background:'#2563EB', color:'#fff', fontWeight:700, fontSize:15,
            padding:'14px 36px', borderRadius:12,
            boxShadow:'0 8px 24px rgba(37,99,235,0.35)',
            transition:'background 0.2s, transform 0.18s',
          }}
          onMouseEnter={e=>{ e.currentTarget.style.background='#1d4ed8'; e.currentTarget.style.transform='scale(1.04)'; }}
          onMouseLeave={e=>{ e.currentTarget.style.background='#2563EB'; e.currentTarget.style.transform='scale(1)'; }}>
            Start Your Move Today →
          </a>
        </div>
      </div>

      <style>{`
        .timeline-desktop { display: none; }
        .timeline-mobile  { display: block; }
        @media (min-width: 1024px) {
          .timeline-desktop { display: block; }
          .timeline-mobile  { display: none; }
        }
      `}</style>
    </section>
  );
}
