import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaChevronDown, FaPhone, FaWhatsapp } from 'react-icons/fa';
import { faqs } from '../data/faqs';
import { CONTACT } from '../data/contact';
import SectionHeading from './SectionHeading';

const Item = ({ faq, open, toggle }) => (
  <div style={{ borderRadius:16, overflow:'hidden', border: open ? '1.5px solid #bfdbfe':'1.5px solid #f1f5f9', background:'#fff', marginBottom:10, boxShadow: open ? '0 4px 20px rgba(37,99,235,0.07)':'0 1px 4px rgba(0,0,0,0.03)', transition:'border-color 0.2s, box-shadow 0.2s' }}>
    <button onClick={toggle} style={{ width:'100%', display:'flex', alignItems:'center', justifyContent:'space-between', gap:12, padding:'18px 22px', background:'none', border:'none', cursor:'pointer', textAlign:'left', fontFamily:'inherit' }}>
      <span style={{ fontWeight:600, fontSize:14, color: open ? '#2563EB':'#0F172A', lineHeight:1.5, flex:1 }}>{faq.question}</span>
      <motion.div animate={{ rotate: open ? 180:0 }} transition={{ duration:0.2 }}
        style={{ width:32, height:32, borderRadius:'50%', background: open ? '#2563EB':'#f1f5f9', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
        <FaChevronDown style={{ color: open ? '#fff':'#64748b', fontSize:11 }} />
      </motion.div>
    </button>
    <AnimatePresence initial={false}>
      {open && (
        <motion.div initial={{ height:0, opacity:0 }} animate={{ height:'auto', opacity:1 }} exit={{ height:0, opacity:0 }} transition={{ duration:0.22 }}>
          <p style={{ padding:'4px 22px 18px', fontSize:13, color:'#64748b', lineHeight:1.75, borderTop:'1px solid #f0f9ff' }}>{faq.answer}</p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

export default function FAQSection() {
  const [open, setOpen] = useState(1);
  return (
    <section style={{ padding:'80px 0', background:'#F8FAFC' }}>
      <div style={{ maxWidth:800, margin:'0 auto', padding:'0 24px' }}>
        <SectionHeading badge="FAQs" title="Frequently Asked Questions" subtitle="Everything you need to know before your move. Still unsure? Call us anytime." />
        <div style={{ marginTop:40 }}>
          {faqs.map(f => (
            <motion.div key={f.id} initial={{ opacity:0, y:8 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ delay:f.id*0.04 }}>
              <Item faq={f} open={open===f.id} toggle={() => setOpen(open===f.id ? null : f.id)} />
            </motion.div>
          ))}
        </div>
        {/* Help strip */}
        <div style={{ marginTop:32, borderRadius:20, overflow:'hidden', background:'linear-gradient(135deg, #0F172A 0%, #1e3a5f 100%)', padding:'28px 32px', display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', gap:16 }}>
          <div>
            <p style={{ color:'#fff', fontWeight:700, fontSize:15 }}>Still have questions?</p>
            <p style={{ color:'#94a3b8', fontSize:13, marginTop:2 }}>Our team is available 24×7 via call or WhatsApp.</p>
          </div>
          <div style={{ display:'flex', gap:10 }}>
            <a href={`tel:${CONTACT.phone1}`} style={{ display:'flex', alignItems:'center', gap:6, background:'#2563EB', color:'#fff', fontWeight:700, fontSize:13, padding:'10px 20px', borderRadius:10, textDecoration:'none', whiteSpace:'nowrap' }}>
              <FaPhone style={{ fontSize:11 }} />Call Us
            </a>
            <a href={CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" style={{ display:'flex', alignItems:'center', gap:6, background:'#22c55e', color:'#fff', fontWeight:700, fontSize:13, padding:'10px 20px', borderRadius:10, textDecoration:'none', whiteSpace:'nowrap' }}>
              <FaWhatsapp style={{ fontSize:13 }} />WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
