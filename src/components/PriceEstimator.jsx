import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaCalculator, FaTruck, FaCheckCircle, FaArrowRight, FaRupeeSign } from 'react-icons/fa';
import { cities } from '../data/cities';
import { CONTACT } from '../data/contact';

const MOVE_TYPES  = ['Home Shifting','Office Relocation','Vehicle Transport','Warehouse Storage'];
const HOUSE_SIZES = ['1 RK / Studio','1 BHK','2 BHK','3 BHK','4 BHK','5+ BHK','Villa / Bungalow'];
const VEHICLES    = ['Auto-Assign (Recommended)','Mini Truck (Tata Ace)','Bolero Pickup','14 ft Truck','20 ft Truck','Container Truck'];

const BASE = { 'Home Shifting':4999,'Office Relocation':9999,'Vehicle Transport':1999,'Warehouse Storage':1499 };
const HM   = { '1 RK / Studio':1,'1 BHK':1.3,'2 BHK':1.6,'3 BHK':2,'4 BHK':2.5,'5+ BHK':3,'Villa / Bungalow':3.5 };

function calc(f) {
  const base = BASE[f.moveType] || 4999;
  const hm   = HM[f.houseSize]  || 1;
  const dist = parseInt(f.distance) || 100;
  const dm   = dist > 500 ? 1.8 : dist > 200 ? 1.4 : 1;
  const fl   = f.liftAvailable === 'No' ? parseInt(f.floor||0)*400 : 0;
  const pk   = f.packing === 'Yes' ? base*0.3 : 0;
  const raw  = Math.round((base*hm*dm + fl + pk)/100)*100;
  return { min: Math.round(raw*0.9/100)*100, max: Math.round(raw*1.15/100)*100 };
}

const fieldStyle = {
  width:'100%', border:'1.5px solid #E2E8F0', borderRadius:10, padding:'10px 14px',
  fontSize:14, fontFamily:'inherit', background:'#F8FAFC', color:'#1E293B', outline:'none',
  transition:'border-color 0.2s, background 0.2s',
};

function Field({ label, required, children }) {
  return (
    <div>
      <label style={{ display:'block', fontSize:11, fontWeight:700, color:'#475569', marginBottom:6, textTransform:'uppercase', letterSpacing:'0.06em' }}>
        {label}{required && <span style={{ color:'#ef4444', marginLeft:2 }}>*</span>}
      </label>
      {children}
    </div>
  );
}

export default function PriceEstimator() {
  const [form, setForm] = useState({
    pickupCity:'', dropCity:'', moveType:'Home Shifting', houseSize:'2 BHK',
    floor:'0', liftAvailable:'Yes', packing:'Yes', vehicle:'Auto-Assign (Recommended)', distance:'200',
  });
  const [result,  setResult]  = useState(null);
  const [loading, setLoading] = useState(false);

  const set = e => setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleFocus = e => { e.target.style.borderColor='#2563EB'; e.target.style.background='#fff'; };
  const handleBlur  = e => { e.target.style.borderColor='#E2E8F0'; e.target.style.background='#F8FAFC'; };

  const calculate = e => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setResult(calc(form)); setLoading(false); }, 1000);
  };

  return (
    <section style={{ padding:'80px 0', background:'#0F172A', position:'relative', overflow:'hidden' }} id="price-estimator">
      {/* Decorative dots */}
      <div style={{ position:'absolute', inset:0, opacity:0.04, backgroundImage:'radial-gradient(circle,#60a5fa 1px,transparent 1px)', backgroundSize:'32px 32px', pointerEvents:'none' }} />
      {/* Glow orbs */}
      <div style={{ position:'absolute', top:'10%', left:'15%', width:400, height:400, borderRadius:'50%', background:'radial-gradient(circle,rgba(37,99,235,0.15) 0%,transparent 70%)', pointerEvents:'none' }} />
      <div style={{ position:'absolute', bottom:'10%', right:'15%', width:400, height:400, borderRadius:'50%', background:'radial-gradient(circle,rgba(249,115,22,0.10) 0%,transparent 70%)', pointerEvents:'none' }} />

      <div style={{ position:'relative', maxWidth:900, margin:'0 auto', padding:'0 24px' }}>

        {/* Section heading */}
        <div style={{ textAlign:'center', marginBottom:48 }}>
          <span style={{ display:'inline-flex', alignItems:'center', gap:8, background:'rgba(255,255,255,0.10)', border:'1px solid rgba(255,255,255,0.18)', color:'rgba(255,255,255,0.85)', borderRadius:99, padding:'6px 16px', fontSize:11, fontWeight:700, letterSpacing:'0.08em', textTransform:'uppercase', marginBottom:16 }}>
            <span style={{ width:6, height:6, borderRadius:'50%', background:'#f97316' }} />
            Price Calculator
          </span>
          <h2 style={{ fontWeight:900, color:'#fff', fontSize:'clamp(1.7rem,3vw,2.4rem)', lineHeight:1.2, marginBottom:12 }}>
            Instant Moving Cost Estimate
          </h2>
          <p style={{ color:'#94a3b8', fontSize:16, lineHeight:1.7, maxWidth:480, margin:'0 auto' }}>
            Fill in your details and get an instant price range. Final quote after our free home survey.
          </p>
        </div>

        {/* Calculator Card */}
        <motion.div
          initial={{ opacity:0, y:28 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.5 }}
          style={{ background:'#fff', borderRadius:24, overflow:'hidden', boxShadow:'0 32px 80px rgba(0,0,0,0.35)' }}>

          {/* Card header */}
          <div style={{ background:'linear-gradient(135deg, #2563EB 0%, #1d4ed8 100%)', padding:'20px 28px', display:'flex', alignItems:'center', gap:14 }}>
            <div style={{ width:44, height:44, borderRadius:14, background:'rgba(255,255,255,0.18)', display:'flex', alignItems:'center', justifyContent:'center' }}>
              <FaCalculator style={{ color:'#fff', fontSize:20 }} />
            </div>
            <div>
              <h3 style={{ color:'#fff', fontWeight:900, fontSize:18, lineHeight:1.1 }}>Moving Cost Calculator</h3>
              <p style={{ color:'rgba(255,255,255,0.72)', fontSize:12, marginTop:2 }}>Estimate in seconds — no sign-up needed</p>
            </div>
            <div style={{ marginLeft:'auto', display:'flex', alignItems:'center', gap:6, background:'rgba(255,255,255,0.15)', padding:'6px 14px', borderRadius:99 }}>
              <span style={{ width:8, height:8, borderRadius:'50%', background:'#4ade80', boxShadow:'0 0 6px #4ade80' }} />
              <span style={{ color:'#fff', fontSize:11, fontWeight:600 }}>Live</span>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={calculate} style={{ padding:'28px 28px 24px' }}>
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:18 }}>
              {/* Pickup city */}
              <Field label="Pickup City" required>
                <select name="pickupCity" value={form.pickupCity} onChange={set} required style={fieldStyle} onFocus={handleFocus} onBlur={handleBlur}>
                  <option value="">— Select City —</option>
                  {cities.map(c => <option key={c}>{c}</option>)}
                </select>
              </Field>

              {/* Drop city */}
              <Field label="Drop City" required>
                <select name="dropCity" value={form.dropCity} onChange={set} required style={fieldStyle} onFocus={handleFocus} onBlur={handleBlur}>
                  <option value="">— Select City —</option>
                  {cities.map(c => <option key={c}>{c}</option>)}
                </select>
              </Field>

              {/* Move type */}
              <Field label="Move Type">
                <select name="moveType" value={form.moveType} onChange={set} style={fieldStyle} onFocus={handleFocus} onBlur={handleBlur}>
                  {MOVE_TYPES.map(t => <option key={t}>{t}</option>)}
                </select>
              </Field>

              {/* House size */}
              <Field label="House / Office Size">
                <select name="houseSize" value={form.houseSize} onChange={set} style={fieldStyle} onFocus={handleFocus} onBlur={handleBlur}>
                  {HOUSE_SIZES.map(s => <option key={s}>{s}</option>)}
                </select>
              </Field>

              {/* Floor */}
              <Field label="Floor Number">
                <input type="number" name="floor" value={form.floor} onChange={set} min="0" max="60" style={fieldStyle} onFocus={handleFocus} onBlur={handleBlur} />
              </Field>

              {/* Lift */}
              <Field label="Lift Available?">
                <select name="liftAvailable" value={form.liftAvailable} onChange={set} style={fieldStyle} onFocus={handleFocus} onBlur={handleBlur}>
                  <option>Yes</option><option>No</option>
                </select>
              </Field>

              {/* Packing */}
              <Field label="Packing Required?">
                <select name="packing" value={form.packing} onChange={set} style={fieldStyle} onFocus={handleFocus} onBlur={handleBlur}>
                  <option>Yes</option><option>No</option>
                </select>
              </Field>

              {/* Vehicle */}
              <Field label="Vehicle Type">
                <select name="vehicle" value={form.vehicle} onChange={set} style={fieldStyle} onFocus={handleFocus} onBlur={handleBlur}>
                  {VEHICLES.map(v => <option key={v}>{v}</option>)}
                </select>
              </Field>

              {/* Distance */}
              <Field label="Est. Distance (km)">
                <input type="number" name="distance" value={form.distance} onChange={set} min="1" placeholder="e.g. 250" style={fieldStyle} onFocus={handleFocus} onBlur={handleBlur} />
              </Field>
            </div>

            <div style={{ marginTop:24, display:'flex', flexWrap:'wrap', alignItems:'center', gap:16 }}>
              <button type="submit" disabled={loading}
                style={{ display:'flex', alignItems:'center', gap:10, background:'#2563EB', color:'#fff', border:'none', fontWeight:700, fontSize:14, padding:'13px 28px', borderRadius:12, cursor:loading?'not-allowed':'pointer', fontFamily:'inherit', opacity:loading?0.7:1, transition:'background 0.2s, transform 0.18s', boxShadow:'0 6px 20px rgba(37,99,235,0.35)' }}
                onMouseEnter={e=>{ if(!loading){ e.currentTarget.style.background='#1d4ed8'; e.currentTarget.style.transform='scale(1.04)'; }}}
                onMouseLeave={e=>{ e.currentTarget.style.background='#2563EB'; e.currentTarget.style.transform='scale(1)'; }}>
                {loading
                  ? <><span style={{ width:16, height:16, border:'2px solid #fff', borderTop:'2px solid transparent', borderRadius:'50%', display:'inline-block', animation:'spin 0.7s linear infinite' }} />Calculating…</>
                  : <><FaCalculator />Calculate Estimate</>
                }
              </button>
              <p style={{ color:'#94a3b8', fontSize:12 }}>*Indicative range. Final price after free home survey.</p>
            </div>
          </form>

          {/* ── Result ── */}
          <AnimatePresence>
            {result && (
              <motion.div
                initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:'auto' }} exit={{ opacity:0, height:0 }} transition={{ duration:0.3 }}
                style={{ overflow:'hidden' }}>
                <div style={{ borderTop:'1px solid #f1f5f9', background:'linear-gradient(135deg,#eff6ff 0%,#f0f9ff 100%)', padding:'28px' }}>

                  {/* Price display */}
                  <div style={{ display:'flex', flexWrap:'wrap', alignItems:'flex-start', justifyContent:'space-between', gap:20, marginBottom:20 }}>
                    <div>
                      <p style={{ display:'flex', alignItems:'center', gap:8, fontSize:13, color:'#475569', marginBottom:8, fontWeight:600 }}>
                        <FaCheckCircle style={{ color:'#22c55e' }} />Estimated Cost Range
                      </p>
                      <div style={{ display:'flex', alignItems:'baseline', gap:8, flexWrap:'wrap' }}>
                        <div style={{ display:'flex', alignItems:'baseline', gap:2 }}>
                          <FaRupeeSign style={{ color:'#1d4ed8', fontSize:20 }} />
                          <span style={{ fontWeight:900, color:'#0F172A', fontSize:40, letterSpacing:'-0.02em', lineHeight:1 }}>
                            {result.min.toLocaleString('en-IN')}
                          </span>
                        </div>
                        <span style={{ color:'#94a3b8', fontSize:24, fontWeight:300 }}>—</span>
                        <div style={{ display:'flex', alignItems:'baseline', gap:2 }}>
                          <FaRupeeSign style={{ color:'#1d4ed8', fontSize:20 }} />
                          <span style={{ fontWeight:900, color:'#0F172A', fontSize:40, letterSpacing:'-0.02em', lineHeight:1 }}>
                            {result.max.toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                      <p style={{ color:'#64748b', fontSize:12, marginTop:6 }}>Packing + loading + transportation included</p>
                    </div>

                    <div style={{ display:'flex', flexDirection:'column', gap:8, minWidth:180 }}>
                      <a href="/book-now" style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:8, background:'#f97316', color:'#fff', fontWeight:700, fontSize:14, padding:'12px 20px', borderRadius:12, textDecoration:'none', boxShadow:'0 4px 16px rgba(249,115,22,0.35)', transition:'background 0.2s' }}
                        onMouseEnter={e=>e.currentTarget.style.background='#ea6c07'}
                        onMouseLeave={e=>e.currentTarget.style.background='#f97316'}>
                        <FaTruck style={{ fontSize:13 }} />Book at This Price
                      </a>
                      <a href={`tel:${CONTACT.phone1}`} style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:6, color:'#2563EB', fontSize:13, fontWeight:600, textDecoration:'none', padding:'8px' }}>
                        📞 {CONTACT.phone1Display}
                      </a>
                    </div>
                  </div>

                  {/* Included features */}
                  <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
                    {['Free Survey Included','No Hidden Charges','Transit Insurance','GPS Tracking','On-Time Guarantee'].map(b => (
                      <span key={b} style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:11, fontWeight:600, color:'#15803d', background:'#dcfce7', border:'1px solid #86efac', padding:'5px 12px', borderRadius:99 }}>
                        <FaCheckCircle style={{ fontSize:9 }} />{b}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Footer note */}
        <p style={{ textAlign:'center', color:'#64748b', fontSize:12, marginTop:16 }}>
          Prices vary based on actual survey. <a href="/quote" style={{ color:'#60a5fa', textDecoration:'underline' }}>Get a precise quote →</a>
        </p>
      </div>

      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </section>
  );
}
