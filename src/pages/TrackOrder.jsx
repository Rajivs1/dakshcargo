import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FaSearch, FaCheckCircle, FaBoxOpen, FaTruck, FaHome, FaTimesCircle, FaPhone } from 'react-icons/fa';
import { MdInventory } from 'react-icons/md';
import { CONTACT } from '../data/contact';

const ORDERS = {
  'DC123456': { id:'DC123456', name:'Rahul Sharma', from:'Bengaluru, KA', to:'Delhi, NCR', service:'Home Relocation', status:3, vehicle:'KA-05-AB-1234', delivery:'July 22, 2024', update:'NH-44, Andhra Pradesh — 2 hrs ago' },
  'DC789012': { id:'DC789012', name:'Priya Patel',  from:'Bangalore', to:'Hyderabad, TG', service:'Office Relocation', status:4, vehicle:'KA-01-CD-5678', delivery:'July 21, 2024', update:'Delivered at destination — Today' },
  'DC345678': { id:'DC345678', name:'Amit Kumar',   from:'Delhi', to:'Bengaluru, KA', service:'Car Transport', status:1, vehicle:'DL-05-EF-9012', delivery:'July 23, 2024', update:'Packing in progress — 30 mins ago' },
};
const STEPS = [
  { label:'Confirmed',   icon:FaCheckCircle },
  { label:'Packing',     icon:FaBoxOpen },
  { label:'Loaded',      icon:MdInventory },
  { label:'In Transit',  icon:FaTruck },
  { label:'Delivered',   icon:FaHome },
];

export default function TrackOrder() {
  const [id, setId] = useState('');
  const [result, setResult] = useState(null);
  const [err, setErr] = useState('');
  const [loading, setLoading] = useState(false);

  const track = e => {
    e.preventDefault();
    setLoading(true); setErr(''); setResult(null);
    setTimeout(() => {
      const o = ORDERS[id.toUpperCase()];
      if (o) setResult(o);
      else setErr(`No booking found for "${id}". Try: DC123456, DC789012, DC345678`);
      setLoading(false);
    }, 1000);
  };

  return (
    <>
      <Helmet>
        <title>Track Order | Daksh Cargo Packers & Movers</title>
        <meta name="description" content="Track your Daksh Cargo shipment in real-time." />
      </Helmet>

      {/* Hero */}
      <div style={{ background:'#0F172A', padding:'80px 24px', position:'relative', overflow:'hidden' }}>
        <div style={{ position:'absolute', inset:0, opacity:0.04, backgroundImage:'radial-gradient(circle,#fff 1px,transparent 1px)', backgroundSize:'32px 32px' }} />
        <div style={{ position:'relative', maxWidth:1280, margin:'0 auto' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14, fontSize:13, color:'#64748b' }}>
            <Link to="/" style={{ color:'#64748b', textDecoration:'none' }}>Home</Link>
            <span>/</span><span style={{ color:'#fff' }}>Track Order</span>
          </div>
          <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} style={{ fontWeight:900, color:'#fff', fontSize:'clamp(2rem,4vw,3.2rem)', marginBottom:10 }}>Track Your Shipment</motion.h1>
          <p style={{ color:'#94a3b8', fontSize:16 }}>Enter your booking ID for real-time status updates.</p>
        </div>
      </div>

      <section style={{ padding:'64px 24px', background:'#F8FAFC' }}>
        <div style={{ maxWidth:680, margin:'0 auto' }}>

          {/* Search */}
          <motion.div initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }}
            style={{ background:'#fff', borderRadius:24, border:'1px solid #f1f5f9', boxShadow:'0 4px 24px rgba(0,0,0,0.06)', overflow:'hidden' }}>
            <div style={{ background:'linear-gradient(135deg,#2563EB,#1d4ed8)', padding:'24px 28px' }}>
              <h2 style={{ color:'#fff', fontWeight:900, fontSize:20 }}>Enter Booking ID</h2>
              <p style={{ color:'rgba(255,255,255,0.72)', fontSize:13, marginTop:2 }}>Found in your confirmation SMS or email</p>
            </div>
            <div style={{ padding:'28px' }}>
              <form onSubmit={track} style={{ display:'flex', gap:10 }}>
                <div style={{ flex:1, position:'relative' }}>
                  <FaSearch style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'#94a3b8' }} />
                  <input value={id} onChange={e=>setId(e.target.value)} placeholder="e.g. DC123456"
                    style={{ width:'100%', border:'2px solid #e2e8f0', borderRadius:12, padding:'12px 14px 12px 40px', fontSize:16, fontFamily:'monospace', fontWeight:600, outline:'none', textTransform:'uppercase', transition:'border-color 0.2s' }}
                    onFocus={e=>e.target.style.borderColor='#2563EB'} onBlur={e=>e.target.style.borderColor='#e2e8f0'} maxLength={10} />
                </div>
                <button type="submit" disabled={loading}
                  style={{ display:'flex', alignItems:'center', gap:8, background:'#2563EB', color:'#fff', fontWeight:700, fontSize:14, padding:'12px 24px', borderRadius:12, border:'none', cursor:loading?'not-allowed':'pointer', opacity:loading?0.7:1, fontFamily:'inherit', whiteSpace:'nowrap' }}>
                  {loading ? <span style={{ width:18, height:18, border:'2px solid #fff', borderTop:'2px solid transparent', borderRadius:'50%', display:'inline-block', animation:'spin 0.7s linear infinite' }} /> : <><FaSearch />Track</>}
                </button>
              </form>
              <div style={{ marginTop:14, background:'#eff6ff', borderRadius:10, padding:'10px 14px', fontSize:12, color:'#1d4ed8', fontWeight:500 }}>
                💡 Try: <strong>DC123456</strong> (In Transit) · <strong>DC789012</strong> (Delivered) · <strong>DC345678</strong> (Packing)
              </div>
            </div>
          </motion.div>

          {/* Error */}
          <AnimatePresence>
            {err && (
              <motion.div initial={{ opacity:0, y:10 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0 }}
                style={{ marginTop:16, display:'flex', alignItems:'flex-start', gap:10, background:'#fef2f2', border:'1px solid #fecaca', borderRadius:16, padding:'16px' }}>
                <FaTimesCircle style={{ color:'#ef4444', fontSize:20, flexShrink:0 }} />
                <p style={{ color:'#dc2626', fontSize:13 }}>{err}</p>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Result */}
          <AnimatePresence>
            {result && (
              <motion.div initial={{ opacity:0, y:24 }} animate={{ opacity:1, y:0 }} style={{ marginTop:20, display:'flex', flexDirection:'column', gap:16 }}>
                {/* Order info */}
                <div style={{ background:'#fff', borderRadius:20, border:'1px solid #f1f5f9', boxShadow:'0 2px 12px rgba(0,0,0,0.04)', padding:'24px' }}>
                  <div style={{ display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:12, marginBottom:20 }}>
                    <div>
                      <p style={{ fontSize:11, color:'#94a3b8', marginBottom:2 }}>Booking ID</p>
                      <p style={{ fontSize:22, fontWeight:900, color:'#2563EB', fontFamily:'monospace' }}>{result.id}</p>
                    </div>
                    <span style={{
                      alignSelf:'flex-start', padding:'6px 16px', borderRadius:99, fontSize:12, fontWeight:700,
                      background: result.status===4 ? '#dcfce7' : result.status===3 ? '#dbeafe' : '#fff7ed',
                      color: result.status===4 ? '#15803d' : result.status===3 ? '#1d4ed8' : '#c2410c',
                    }}>{STEPS[result.status]?.label}</span>
                  </div>
                  <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(140px,1fr))', gap:16, fontSize:13 }}>
                    {[['Customer', result.name],['Service', result.service],['Vehicle', result.vehicle],['From', result.from],['To', result.to],['Est. Delivery', result.delivery]].map(([l,v]) => (
                      <div key={l}>
                        <p style={{ color:'#94a3b8', fontSize:11, marginBottom:2 }}>{l}</p>
                        <p style={{ fontWeight:600, color:'#0F172A' }}>{v}</p>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop:16, background:'#fffbeb', border:'1px solid #fde68a', borderRadius:12, padding:'10px 14px', display:'flex', alignItems:'center', gap:8, fontSize:13 }}>
                    <span style={{ fontSize:16 }}>📍</span>
                    <span style={{ color:'#92400e', fontWeight:500 }}>Last Update: {result.update}</span>
                  </div>
                </div>

                {/* Progress */}
                <div style={{ background:'#fff', borderRadius:20, border:'1px solid #f1f5f9', boxShadow:'0 2px 12px rgba(0,0,0,0.04)', padding:'24px' }}>
                  <h3 style={{ fontWeight:700, color:'#0F172A', marginBottom:24, fontSize:15 }}>Shipment Progress</h3>
                  <div style={{ position:'relative' }}>
                    <div style={{ position:'absolute', top:20, left:20, right:20, height:2, background:'#f1f5f9' }}>
                      <motion.div initial={{ width:'0%' }} animate={{ width:`${(result.status/(STEPS.length-1))*100}%` }} transition={{ duration:1 }}
                        style={{ height:'100%', background:'linear-gradient(90deg,#2563EB,#22c55e)' }} />
                    </div>
                    <div style={{ display:'grid', gridTemplateColumns:`repeat(${STEPS.length},1fr)`, gap:4, position:'relative' }}>
                      {STEPS.map((s, i) => {
                        const done = i <= result.status;
                        const active = i === result.status;
                        return (
                          <motion.div key={s.label} initial={{ scale:0 }} animate={{ scale:1 }} transition={{ delay:i*0.12 }}
                            style={{ display:'flex', flexDirection:'column', alignItems:'center', textAlign:'center' }}>
                            <div style={{
                              position:'relative', zIndex:1, width:40, height:40, borderRadius:'50%', marginBottom:10,
                              display:'flex', alignItems:'center', justifyContent:'center',
                              background: active ? '#2563EB' : done ? '#22c55e' : '#f1f5f9',
                              boxShadow: active ? '0 0 0 4px rgba(37,99,235,0.20)':'none',
                              transition:'all 0.3s',
                            }}>
                              <s.icon style={{ color: done||active ? '#fff':'#94a3b8', fontSize:14 }} />
                              {active && <span style={{ position:'absolute', top:-3, right:-3, width:12, height:12, borderRadius:'50%', background:'#f97316', border:'2px solid #fff', animation:'pulse2 1.5s infinite' }} />}
                            </div>
                            <p style={{ fontSize:10, fontWeight:600, color: done ? '#0F172A':'#94a3b8', lineHeight:1.3 }}>{s.label}</p>
                          </motion.div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Support */}
                <div style={{ background:'#eff6ff', borderRadius:20, padding:'20px 24px', display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', gap:12 }}>
                  <div>
                    <p style={{ fontWeight:700, color:'#0F172A', fontSize:14 }}>Need help with this shipment?</p>
                    <p style={{ color:'#64748b', fontSize:12, marginTop:2 }}>Support available 24×7</p>
                  </div>
                  <a href={`tel:${CONTACT.phone1}`} style={{ display:'flex', alignItems:'center', gap:8, background:'#2563EB', color:'#fff', fontWeight:700, fontSize:13, padding:'10px 20px', borderRadius:10, textDecoration:'none' }}>
                    <FaPhone style={{ fontSize:11 }} />Call Support
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes pulse2{0%,100%{opacity:1}50%{opacity:0.4}}`}</style>
    </>
  );
}
