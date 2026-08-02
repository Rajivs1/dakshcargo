import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaPaperPlane, FaUser, FaPhone, FaEnvelope, FaTruck, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import { cities } from '../data/cities';

const MOVE_TYPES  = ['Home Shifting','Office Relocation','Car Transport','Bike Transport','Warehouse Storage','Loading & Unloading','Interstate Moving'];
const HOUSE_SIZES = ['1 RK','1 BHK','2 BHK','3 BHK','4 BHK','4+ BHK','Villa / Bungalow','Office'];

const inputStyle = (hasErr) => ({
  width:'100%', border:`1.5px solid ${hasErr ? '#ef4444':'#E2E8F0'}`, borderRadius:10,
  padding:'10px 14px', fontSize:14, fontFamily:'inherit', background: hasErr ? '#fff5f5':'#F8FAFC',
  color:'#1E293B', outline:'none', transition:'all 0.2s',
});
const inputWithIconStyle = (hasErr) => ({ ...inputStyle(hasErr), paddingLeft:38 });

function Field({ label, required, icon:Icon, error, children }) {
  return (
    <div>
      <label style={{ display:'block', fontSize:12, fontWeight:700, color:'#475569', marginBottom:6, textTransform:'uppercase', letterSpacing:'0.05em' }}>
        {label}{required && <span style={{ color:'#ef4444', marginLeft:3 }}>*</span>}
      </label>
      <div style={{ position:'relative' }}>
        {Icon && <Icon style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'#94a3b8', fontSize:13, pointerEvents:'none' }} />}
        {children}
      </div>
      {error && <p style={{ color:'#ef4444', fontSize:11, marginTop:4 }}>{error.message}</p>}
    </div>
  );
}

export default function QuoteForm() {
  const [submitted, setSubmitted] = useState(false);
  const { register, handleSubmit, formState:{ errors, isSubmitting }, reset } = useForm();

  const onSubmit = async (data) => {
    await new Promise(r => setTimeout(r, 1400));
    console.log('Quote:', data);
    setSubmitted(true);
  };

  const focusStyle  = e => { e.target.style.borderColor='#2563EB'; e.target.style.background='#fff'; e.target.style.boxShadow='0 0 0 3px rgba(37,99,235,0.10)'; };
  const blurStyle   = e => { e.target.style.borderColor='#E2E8F0'; e.target.style.background='#F8FAFC'; e.target.style.boxShadow='none'; };

  if (submitted) return (
    <motion.div initial={{ scale:0.85, opacity:0 }} animate={{ scale:1, opacity:1 }}
      style={{ textAlign:'center', padding:'56px 32px' }}>
      <motion.div animate={{ scale:[1,1.12,1] }} transition={{ duration:0.5 }}
        style={{ width:80, height:80, borderRadius:'50%', background:'#dcfce7', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px' }}>
        <FaCheckCircle style={{ color:'#22c55e', fontSize:36 }} />
      </motion.div>
      <h3 style={{ fontWeight:900, color:'#0F172A', fontSize:22, marginBottom:8 }}>Quote Request Sent! 🎉</h3>
      <p style={{ color:'#475569', fontSize:15, marginBottom:4 }}>Our team will call you within <strong>2 hours</strong>.</p>
      <p style={{ color:'#94a3b8', fontSize:13, marginBottom:28 }}>Check your email for a confirmation with estimated pricing.</p>
      <button onClick={() => { setSubmitted(false); reset(); }}
        style={{ background:'#2563EB', color:'#fff', border:'none', borderRadius:12, padding:'12px 28px', fontSize:14, fontWeight:700, cursor:'pointer', fontFamily:'inherit', transition:'background 0.2s' }}
        onMouseEnter={e=>e.currentTarget.style.background='#1d4ed8'}
        onMouseLeave={e=>e.currentTarget.style.background='#2563EB'}>
        Submit Another Request
      </button>
    </motion.div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ padding:'28px' }} noValidate>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:18 }}>

        <Field label="Full Name" required icon={FaUser} error={errors.name}>
          <input {...register('name',{ required:'Name is required', minLength:{ value:2, message:'Min 2 characters' } })}
            type="text" placeholder="Your full name"
            style={inputWithIconStyle(errors.name)}
            onFocus={focusStyle} onBlur={blurStyle} />
        </Field>

        <Field label="Phone Number" required icon={FaPhone} error={errors.phone}>
          <input {...register('phone',{ required:'Phone is required', pattern:{ value:/^[6-9]\d{9}$/, message:'Enter valid 10-digit mobile' } })}
            type="tel" placeholder="10-digit mobile"
            style={inputWithIconStyle(errors.phone)}
            onFocus={focusStyle} onBlur={blurStyle} />
        </Field>

        <Field label="Email Address" required icon={FaEnvelope} error={errors.email}>
          <input {...register('email',{ required:'Email is required', pattern:{ value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/, message:'Enter valid email' } })}
            type="email" placeholder="you@example.com"
            style={inputWithIconStyle(errors.email)}
            onFocus={focusStyle} onBlur={blurStyle} />
        </Field>

        <Field label="Move Type" required icon={FaTruck} error={errors.moveType}>
          <select {...register('moveType',{ required:'Select move type' })}
            style={inputWithIconStyle(errors.moveType)}
            onFocus={focusStyle} onBlur={blurStyle}>
            <option value="">Select type</option>
            {MOVE_TYPES.map(t => <option key={t}>{t}</option>)}
          </select>
        </Field>

        <Field label="Pickup Address" required icon={FaMapMarkerAlt} error={errors.pickupAddress}>
          <input {...register('pickupAddress',{ required:'Pickup address is required' })}
            type="text" placeholder="Full pickup address"
            style={inputWithIconStyle(errors.pickupAddress)}
            onFocus={focusStyle} onBlur={blurStyle} />
        </Field>

        <Field label="Drop Address" required icon={FaMapMarkerAlt} error={errors.dropAddress}>
          <input {...register('dropAddress',{ required:'Drop address is required' })}
            type="text" placeholder="Full delivery address"
            style={{ ...inputWithIconStyle(errors.dropAddress), '--icon-color':'#f97316' }}
            onFocus={focusStyle} onBlur={blurStyle} />
        </Field>

        <Field label="Moving Date" required icon={FaCalendarAlt} error={errors.movingDate}>
          <input {...register('movingDate',{ required:'Select a moving date' })}
            type="date" min={new Date().toISOString().split('T')[0]}
            style={inputWithIconStyle(errors.movingDate)}
            onFocus={focusStyle} onBlur={blurStyle} />
        </Field>

        <Field label="House / Office Size" error={errors.houseSize}>
          <select {...register('houseSize')}
            style={inputStyle(false)}
            onFocus={focusStyle} onBlur={blurStyle}>
            <option value="">Select size</option>
            {HOUSE_SIZES.map(s => <option key={s}>{s}</option>)}
          </select>
        </Field>

        {/* Additional Notes — full width */}
        <div style={{ gridColumn:'1 / -1' }}>
          <label style={{ display:'block', fontSize:12, fontWeight:700, color:'#475569', marginBottom:6, textTransform:'uppercase', letterSpacing:'0.05em' }}>Additional Notes</label>
          <textarea {...register('notes')} rows={3}
            placeholder="Special items, fragile goods, access issues, parking notes..."
            style={{ width:'100%', border:'1.5px solid #E2E8F0', borderRadius:10, padding:'10px 14px', fontSize:14, fontFamily:'inherit', background:'#F8FAFC', color:'#1E293B', outline:'none', resize:'vertical', transition:'all 0.2s' }}
            onFocus={focusStyle} onBlur={blurStyle} />
        </div>
      </div>

      <button type="submit" disabled={isSubmitting}
        style={{ marginTop:22, width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:10, background:'#f97316', color:'#fff', border:'none', borderRadius:12, padding:'14px', fontSize:15, fontWeight:700, cursor:isSubmitting?'not-allowed':'pointer', fontFamily:'inherit', opacity:isSubmitting?0.7:1, transition:'background 0.2s, transform 0.18s', boxShadow:'0 6px 20px rgba(249,115,22,0.35)' }}
        onMouseEnter={e=>{ if(!isSubmitting){ e.currentTarget.style.background='#ea6c07'; e.currentTarget.style.transform='scale(1.02)'; }}}
        onMouseLeave={e=>{ e.currentTarget.style.background='#f97316'; e.currentTarget.style.transform='scale(1)'; }}>
        {isSubmitting
          ? <><span style={{ width:18, height:18, border:'2px solid #fff', borderTop:'2px solid transparent', borderRadius:'50%', display:'inline-block', animation:'spin 0.7s linear infinite' }} />Submitting…</>
          : <><FaPaperPlane />Get Free Quote Now</>
        }
      </button>
      <p style={{ textAlign:'center', color:'#94a3b8', fontSize:12, marginTop:10 }}>🔒 Your data is safe. No spam, ever.</p>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </form>
  );
}
