import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { testimonials } from '../data/testimonials';
import SectionHeading from './SectionHeading';

const Stars = ({ n }) => (
  <div style={{ display:'flex', gap:2 }}>
    {[1,2,3,4,5].map(i => <FaStar key={i} style={{ color: i<=n ? '#fbbf24':'#e2e8f0', fontSize:11 }} />)}
  </div>
);

export default function TestimonialsSection() {
  return (
    <section style={{ padding:'80px 0', background:'#F8FAFC' }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 24px' }}>
        <SectionHeading
          badge="Customer Reviews"
          title="What Our Customers Say"
          subtitle="5,000+ happy families and businesses trust Daksh Cargo for their most important moves."
        />

        {/* Rating summary */}
        <motion.div initial={{ opacity:0, y:16 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }}
          style={{ maxWidth:560, margin:'32px auto', background:'#fff', borderRadius:20, border:'1px solid #f1f5f9', boxShadow:'0 2px 16px rgba(0,0,0,0.05)', padding:'24px', display:'flex', flexWrap:'wrap', gap:24, alignItems:'center' }}>
          <div style={{ textAlign:'center', minWidth:80 }}>
            <div style={{ fontSize:52, fontWeight:900, color:'#2563EB', lineHeight:1 }}>4.9</div>
            <Stars n={5} />
            <div style={{ fontSize:11, color:'#94a3b8', marginTop:4 }}>2,400+ reviews</div>
          </div>
          <div style={{ flex:1, minWidth:180 }}>
            {[{s:5,p:85},{s:4,p:10},{s:3,p:3},{s:2,p:1},{s:1,p:1}].map(({s,p},i) => (
              <div key={s} style={{ display:'flex', alignItems:'center', gap:8, marginBottom:6, fontSize:11 }}>
                <span style={{ color:'#94a3b8', width:14, textAlign:'right' }}>{s}</span>
                <FaStar style={{ color:'#fbbf24', fontSize:9 }} />
                <div style={{ flex:1, height:6, background:'#f1f5f9', borderRadius:99, overflow:'hidden' }}>
                  <motion.div initial={{ width:0 }} whileInView={{ width:`${p}%` }} viewport={{ once:true }}
                    transition={{ duration:0.8, delay:i*0.1 }}
                    style={{ height:'100%', background:'#fbbf24', borderRadius:99 }} />
                </div>
                <span style={{ color:'#94a3b8', width:28 }}>{p}%</span>
              </div>
            ))}
          </div>
          <div style={{ display:'flex', flexDirection:'column', gap:6 }}>
            {['Google','Justdial','Sulekha'].map(p => (
              <div key={p} style={{ display:'flex', alignItems:'center', gap:6, background:'#f8fafc', border:'1px solid #f1f5f9', borderRadius:8, padding:'6px 12px', fontSize:11, color:'#475569', fontWeight:600 }}>
                <FaStar style={{ color:'#fbbf24', fontSize:9 }} />{p} 4.9★
              </div>
            ))}
          </div>
        </motion.div>

        {/* Carousel */}
        <Swiper
          modules={[Autoplay, Pagination]}
          spaceBetween={20} slidesPerView={1} loop
          autoplay={{ delay:4500, disableOnInteraction:false }}
          pagination={{ clickable:true }}
          breakpoints={{ 640:{ slidesPerView:2 }, 1024:{ slidesPerView:3 } }}
          style={{ paddingBottom:48, marginTop:8 }}>
          {testimonials.map(t => (
            <SwiperSlide key={t.id} style={{ height:'auto' }}>
              <div style={{ background:'#fff', borderRadius:20, border:'1px solid #f1f5f9', boxShadow:'0 2px 12px rgba(0,0,0,0.04)', padding:'24px', display:'flex', flexDirection:'column', height:'100%', transition:'box-shadow 0.25s, transform 0.25s' }}
                onMouseEnter={e=>{ e.currentTarget.style.boxShadow='0 16px 48px rgba(37,99,235,0.10)'; e.currentTarget.style.transform='translateY(-4px)'; }}
                onMouseLeave={e=>{ e.currentTarget.style.boxShadow='0 2px 12px rgba(0,0,0,0.04)'; e.currentTarget.style.transform='none'; }}>
                <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:14 }}>
                  <FaQuoteLeft style={{ color:'#dbeafe', fontSize:28 }} />
                  <div style={{ textAlign:'right' }}>
                    <Stars n={t.rating} />
                    <div style={{ fontSize:11, color:'#94a3b8', marginTop:2 }}>{t.date}</div>
                  </div>
                </div>
                <p style={{ color:'#475569', fontSize:13, lineHeight:1.7, flex:1, marginBottom:12, display:'-webkit-box', WebkitLineClamp:4, WebkitBoxOrient:'vertical', overflow:'hidden' }}>
                  "{t.review}"
                </p>
                <span style={{ display:'inline-block', background:'#eff6ff', color:'#2563EB', fontSize:10, fontWeight:700, padding:'3px 10px', borderRadius:99, marginBottom:14 }}>{t.service}</span>
                <div style={{ display:'flex', alignItems:'center', gap:10, paddingTop:14, borderTop:'1px solid #f8fafc' }}>
                  <img src={t.avatar} alt={t.name} loading="lazy" style={{ width:40, height:40, borderRadius:'50%', objectFit:'cover', border:'2px solid #dbeafe' }} />
                  <div>
                    <div style={{ fontWeight:700, color:'#0F172A', fontSize:13 }}>{t.name}</div>
                    <div style={{ color:'#94a3b8', fontSize:11 }}>{t.city}</div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
