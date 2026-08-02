import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { FaCheckCircle, FaPaperPlane, FaUser, FaPhone, FaMapMarkerAlt, FaCalendarAlt, FaTruck, FaBoxOpen } from 'react-icons/fa';

const ITEMS = ['Furniture','Electronics','Kitchen Items','Clothes / Wardrobe','Car','Bike','Books','Fragile Items','Gym Equipment','AC / Appliances'];

const iS = (err) => ({
  width:'100%', border:`1.5px solid ${err?'#ef4444':'#E2E8F0'}`, borderRadius:10,
  padding:'10px 14px', fontSize:14, fontFamily:'inherit',
  background: err ? '#fff5f5':'#F8FAFC', color:'#1E293B', outline:'none', transition:'all 0.2s',
});
const iSIcon = (err) => ({ ...iS(err), paddingLeft:38 });
const onF = e => { e.target.style.borderColor='#2563EB'; e.target.style.background='#fff'; e.target.style.boxShadow='0 0 0 3px rgba(37,99,235,0.10)'; };
const onB = e => { e.target.style.borderColor='#E2E8F0'; e.target.style.background='#F8FAFC'; e.target.style.boxShadow='none'; };

function Label({ text, required }) {
  return (
    <label style={{ display:'block', fontSize:11, fontWeight:700, color:'#475569', marginBottom:6, textTransform:'uppercase', letterSpacing:'0.05em' }}>
      {text}{required && <span style={{ color:'#ef4444', marginLeft:2 }}>*</span>}
    </label>
  );
}

export default function BookingForm() {
  const [submitted,     setSubmitted]     = useState(false);
  const [selectedItems, setSelectedItems] = useState([]);
  const [bookingRef,    setBookingRef]    = useState('');
  const { register, handleSubmit, formState:{ errors, isSubmitting }, reset } = useForm();

  const toggleItem = item => setSelectedItems(p => p.includes(item) ? p.filter(i=>i!==item) : [...p, item]);

  const onSubmit = async (data) => {
    await new Promise(r => setTimeout(r, 1400));
    setBookingRef(`DC${Math.floor(100000 + Math.random() * 900000)}`);
    console.log('Booking:', { ...data, items: selectedItems });
    setSubmitted(true);
  };

  if (submitted) return (
    <motion.div initial={{ scale:0.85, opacity:0 }} animate={{ scale:1, opacity:1 }}
      style={{ textAlign:'center', padding:'56px 24px' }}>
      <motion.div animate={{ scale:[1,1.12,1] }} transition={{ duration:0.5 }}
        style={{ width:88, height:88, borderRadius:'50%', background:'#dcfce7', display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto 20px' }}>
        <FaCheckCircle style={{ color:'#22c55e', fontSize:42 }} />
      </motion.div>
      <h3 style={{ fontWeight:900, color:'#0F172A', fontSize:22, marginBottom:8 }}>Move Booked Successfully! 🎉</h3>
      <p style={{ color:'#475569', fontSize:15, marginBottom:4 }}>
        Your booking ref: <strong style={{ color:'#2563EB', fontFamily:'monospace' }}>{bookingRef}</strong>
      </p>
      <p style={{ color:'#94a3b8', fontSize:13, marginBottom:28 }}>Our team will contact you within 1 hour to confirm all details.</p>
      <div style={{ display:'flex', gap:10, justifyContent:'center', flexWrap:'wrap' }}>
        <button onClick={() => { setSubmitted(false); reset(); setSelectedItems([]); }}
          style={{ background:'#2563EB', color:'#fff', border:'none', borderRadius:12, padding:'12px 24px', fontSize:14, fontWeight:700, cursor:'pointer', fontFamily:'inherit' }}>
          Book Another Move
        </button>
        <a href="/track-order" style={{ display:'inline-flex', alignItems:'center', padding:'12px 24px', background:'#f0fdf4', color:'#15803d', border:'1.5px solid #86efac', borderRadius:12, fontSize:14, fontWeight:700, textDecoration:'none' }}>
          Track My Booking
        </a>
      </div>
    </motion.div>
  );

  return (
    <form onSubmit={handleSubmit(onSubmit)} style={{ padding:'28px' }} noValidate>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(220px,1fr))', gap:18 }}>

        {/* Name */}
        <div>
          <Label text="Customer Name" required />
          <div style={{ position:'relative' }}>
            <FaUser style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'#94a3b8', fontSize:13 }} />
            <input {...register('name',{ required:'Name is required' })} type="text" placeholder="Your full name"
              style={iSIcon(errors.name)} onFocus={onF} onBlur={onB} />
          </div>
          {errors.name && <p style={{ color:'#ef4444', fontSize:11, marginTop:4 }}>{errors.name.message}</p>}
        </div>

        {/* Phone */}
        <div>
          <Label text="Phone Number" required />
          <div style={{ position:'relative' }}>
            <FaPhone style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'#94a3b8', fontSize:13 }} />
            <input {...register('phone',{ required:'Phone is required', pattern:{ value:/^[6-9]\d{9}$/, message:'Enter valid 10-digit mobile' } })}
              type="tel" placeholder="10-digit mobile" style={iSIcon(errors.phone)} onFocus={onF} onBlur={onB} />
          </div>
          {errors.phone && <p style={{ color:'#ef4444', fontSize:11, marginTop:4 }}>{errors.phone.message}</p>}
        </div>

        {/* Pickup */}
        <div>
          <Label text="Pickup Address" required />
          <div style={{ position:'relative' }}>
            <FaMapMarkerAlt style={{ position:'absolute', left:12, top:14, color:'#94a3b8', fontSize:13 }} />
            <textarea {...register('pickupAddress',{ required:'Pickup address required' })} rows={2}
              placeholder="Full address with city & pincode"
              style={{ ...iSIcon(errors.pickupAddress), resize:'none', paddingTop:10 }}
              onFocus={onF} onBlur={onB} />
          </div>
          {errors.pickupAddress && <p style={{ color:'#ef4444', fontSize:11, marginTop:4 }}>{errors.pickupAddress.message}</p>}
        </div>

        {/* Drop */}
        <div>
          <Label text="Drop Address" required />
          <div style={{ position:'relative' }}>
            <FaMapMarkerAlt style={{ position:'absolute', left:12, top:14, color:'#f97316', fontSize:13 }} />
            <textarea {...register('dropAddress',{ required:'Drop address required' })} rows={2}
              placeholder="Delivery address with city & pincode"
              style={{ ...iSIcon(errors.dropAddress), resize:'none', paddingTop:10 }}
              onFocus={onF} onBlur={onB} />
          </div>
          {errors.dropAddress && <p style={{ color:'#ef4444', fontSize:11, marginTop:4 }}>{errors.dropAddress.message}</p>}
        </div>

        {/* Date/Time */}
        <div>
          <Label text="Preferred Date & Time" required />
          <div style={{ position:'relative' }}>
            <FaCalendarAlt style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'#94a3b8', fontSize:13 }} />
            <input {...register('preferredTime',{ required:'Select preferred time' })}
              type="datetime-local" min={new Date().toISOString().slice(0,16)}
              style={iSIcon(errors.preferredTime)} onFocus={onF} onBlur={onB} />
          </div>
          {errors.preferredTime && <p style={{ color:'#ef4444', fontSize:11, marginTop:4 }}>{errors.preferredTime.message}</p>}
        </div>

        {/* Vehicle */}
        <div>
          <Label text="Preferred Vehicle" />
          <div style={{ position:'relative' }}>
            <FaTruck style={{ position:'absolute', left:12, top:'50%', transform:'translateY(-50%)', color:'#94a3b8', fontSize:13 }} />
            <select {...register('vehicleType')} style={iSIcon(false)} onFocus={onF} onBlur={onB}>
              <option value="">Auto-Assign (Recommended)</option>
              <option>Mini Truck (Tata Ace)</option>
              <option>Bolero Pickup</option>
              <option>14 ft Truck</option>
              <option>20 ft Container</option>
            </select>
          </div>
        </div>

        {/* Packing */}
        <div>
          <Label text="Packing Required?" />
          <div style={{ display:'flex', gap:16, paddingTop:4 }}>
            {['Full Packing','Partial','No Packing'].map(opt => (
              <label key={opt} style={{ display:'flex', alignItems:'center', gap:6, fontSize:13, color:'#475569', cursor:'pointer' }}>
                <input {...register('packing')} type="radio" value={opt} defaultChecked={opt==='Full Packing'} style={{ accentColor:'#2563EB' }} />
                {opt}
              </label>
            ))}
          </div>
        </div>

        {/* Items — full width */}
        <div style={{ gridColumn:'1 / -1' }}>
          <Label text="Items to Move" />
          <p style={{ fontSize:12, color:'#94a3b8', marginBottom:10 }}>Select all that apply</p>
          <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
            {ITEMS.map(item => (
              <button key={item} type="button" onClick={() => toggleItem(item)}
                style={{
                  padding:'7px 14px', borderRadius:99, fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit', border:'none', transition:'all 0.2s',
                  background: selectedItems.includes(item) ? '#2563EB':'#F8FAFC',
                  color: selectedItems.includes(item) ? '#fff':'#475569',
                  boxShadow: selectedItems.includes(item) ? '0 2px 8px rgba(37,99,235,0.30)':'0 1px 3px rgba(0,0,0,0.06)',
                  outline: selectedItems.includes(item) ? 'none':'1.5px solid #E2E8F0',
                }}>
                <FaBoxOpen style={{ display:'inline', fontSize:10, marginRight:5, opacity:0.7 }} />
                {item}
              </button>
            ))}
          </div>
        </div>

        {/* Instructions */}
        <div style={{ gridColumn:'1 / -1' }}>
          <Label text="Special Instructions" />
          <textarea {...register('instructions')} rows={3}
            placeholder="Fragile items, access issues, elevator/stairs, parking notes..."
            style={{ width:'100%', border:'1.5px solid #E2E8F0', borderRadius:10, padding:'10px 14px', fontSize:14, fontFamily:'inherit', background:'#F8FAFC', color:'#1E293B', outline:'none', resize:'vertical', transition:'all 0.2s' }}
            onFocus={onF} onBlur={onB} />
        </div>
      </div>

      {/* Submit */}
      <button type="submit" disabled={isSubmitting}
        style={{ marginTop:22, width:'100%', display:'flex', alignItems:'center', justifyContent:'center', gap:10, background:'#2563EB', color:'#fff', border:'none', borderRadius:12, padding:'14px', fontSize:15, fontWeight:700, cursor:isSubmitting?'not-allowed':'pointer', fontFamily:'inherit', opacity:isSubmitting?0.7:1, transition:'background 0.2s, transform 0.18s', boxShadow:'0 6px 20px rgba(37,99,235,0.35)' }}
        onMouseEnter={e=>{ if(!isSubmitting){ e.currentTarget.style.background='#1d4ed8'; e.currentTarget.style.transform='scale(1.02)'; }}}
        onMouseLeave={e=>{ e.currentTarget.style.background='#2563EB'; e.currentTarget.style.transform='scale(1)'; }}>
        {isSubmitting
          ? <><span style={{ width:18, height:18, border:'2px solid #fff', borderTop:'2px solid transparent', borderRadius:'50%', display:'inline-block', animation:'bspin 0.7s linear infinite' }} />Confirming Booking…</>
          : <><FaPaperPlane />Confirm Booking</>
        }
      </button>
      <p style={{ textAlign:'center', color:'#94a3b8', fontSize:12, marginTop:10 }}>
        ✅ No advance payment. Pay only after confirmation.
      </p>
      <style>{`@keyframes bspin{to{transform:rotate(360deg)}}`}</style>
    </form>
  );
}
