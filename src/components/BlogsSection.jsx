import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaClock, FaUser } from 'react-icons/fa';
import { blogs } from '../data/blogs';
import SectionHeading from './SectionHeading';

const CAT_COLORS = {
  'Moving Tips':      { bg:'#dbeafe', color:'#1d4ed8' },
  'Packing Guide':    { bg:'#ffedd5', color:'#c2410c' },
  'Business Moving':  { bg:'#ede9fe', color:'#7c3aed' },
  'Vehicle Transport':{ bg:'#dcfce7', color:'#15803d' },
  'Insurance':        { bg:'#fee2e2', color:'#dc2626' },
  'Relocation Guide': { bg:'#fef3c7', color:'#b45309' },
};

const BlogCard = ({ blog, i }) => {
  const cat = CAT_COLORS[blog.category] || { bg:'#f1f5f9', color:'#475569' };
  return (
    <motion.article initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }} transition={{ duration:0.45, delay:i*0.09 }} viewport={{ once:true }}
      style={{ background:'#fff', borderRadius:20, overflow:'hidden', border:'1px solid #f1f5f9', boxShadow:'0 2px 12px rgba(0,0,0,0.04)', transition:'transform 0.28s ease, box-shadow 0.28s ease', display:'flex', flexDirection:'column' }}
      onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-8px)'; e.currentTarget.style.boxShadow='0 20px 48px rgba(37,99,235,0.10)'; }}
      onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 2px 12px rgba(0,0,0,0.04)'; }}>
      <div style={{ position:'relative', height:196, overflow:'hidden', background:'#e2e8f0' }}>
        <img src={blog.image} alt={blog.title} loading="lazy" style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.5s ease' }}
          onMouseEnter={e=>e.currentTarget.style.transform='scale(1.07)'}
          onMouseLeave={e=>e.currentTarget.style.transform='none'} />
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top, rgba(0,0,0,0.25) 0%, transparent 60%)' }} />
        <span style={{ position:'absolute', top:12, left:12, background:cat.bg, color:cat.color, fontSize:10, fontWeight:700, padding:'4px 10px', borderRadius:99 }}>{blog.category}</span>
      </div>
      <div style={{ padding:'20px', display:'flex', flexDirection:'column', flex:1 }}>
        <div style={{ display:'flex', flexWrap:'wrap', gap:12, fontSize:11, color:'#94a3b8', marginBottom:10 }}>
          <span style={{ display:'flex', alignItems:'center', gap:4 }}><FaUser style={{ fontSize:9 }} />{blog.author}</span>
          <span style={{ display:'flex', alignItems:'center', gap:4 }}><FaClock style={{ fontSize:9 }} />{blog.readTime}</span>
          <span>{blog.date}</span>
        </div>
        <h3 style={{ fontWeight:800, color:'#0F172A', fontSize:15, lineHeight:1.45, marginBottom:8, flex:1, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{blog.title}</h3>
        <p style={{ color:'#64748b', fontSize:12, lineHeight:1.7, marginBottom:14, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{blog.excerpt}</p>
        <Link to={`/blogs/${blog.slug}`} style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, fontWeight:700, color:'#2563EB', textDecoration:'none', transition:'color 0.2s' }}
          onMouseEnter={e=>e.currentTarget.style.color='#f97316'}
          onMouseLeave={e=>e.currentTarget.style.color='#2563EB'}>
          Read Article <FaArrowRight style={{ fontSize:10 }} />
        </Link>
      </div>
    </motion.article>
  );
};

export default function BlogsSection({ limit = 3 }) {
  return (
    <section style={{ padding:'80px 0', background:'#F8FAFC' }}>
      <div style={{ maxWidth:1280, margin:'0 auto', padding:'0 24px' }}>
        <SectionHeading badge="Moving Tips & Guides" title="Expert Advice for a Smooth Move" subtitle="Packing guides, relocation tips, and insurance advice from our moving experts." />
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill, minmax(280px, 1fr))', gap:24, marginTop:48 }}>
          {blogs.slice(0, limit).map((b, i) => <BlogCard key={b.id} blog={b} i={i} />)}
        </div>
        {limit < blogs.length && (
          <div style={{ textAlign:'center', marginTop:40 }}>
            <Link to="/blogs" style={{ display:'inline-flex', alignItems:'center', gap:8, background:'#0F172A', color:'#fff', fontWeight:700, fontSize:14, padding:'14px 32px', borderRadius:12, textDecoration:'none', boxShadow:'0 6px 20px rgba(15,23,42,0.25)', transition:'background 0.2s, transform 0.18s' }}
              onMouseEnter={e=>{ e.currentTarget.style.background='#2563EB'; e.currentTarget.style.transform='scale(1.04)'; }}
              onMouseLeave={e=>{ e.currentTarget.style.background='#0F172A'; e.currentTarget.style.transform='scale(1)'; }}>
              View All Articles <FaArrowRight style={{ fontSize:12 }} />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
