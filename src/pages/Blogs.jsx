import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaClock, FaUser, FaSearch, FaArrowRight } from 'react-icons/fa';
import { blogs } from '../data/blogs';

const CAT_COLORS = {
  'Moving Tips':{ bg:'#dbeafe',color:'#1d4ed8' }, 'Packing Guide':{ bg:'#ffedd5',color:'#c2410c' },
  'Business Moving':{ bg:'#ede9fe',color:'#7c3aed' }, 'Vehicle Transport':{ bg:'#dcfce7',color:'#15803d' },
  'Insurance':{ bg:'#fee2e2',color:'#dc2626' }, 'Relocation Guide':{ bg:'#fef3c7',color:'#b45309' },
};
const CATS = ['All', 'Moving Tips', 'Packing Guide', 'Business Moving', 'Vehicle Transport', 'Insurance', 'Relocation Guide'];

export default function Blogs() {
  const [search, setSearch] = useState('');
  const [cat,    setCat]    = useState('All');

  const filtered = blogs.filter(b =>
    (cat==='All' || b.category===cat) &&
    (b.title.toLowerCase().includes(search.toLowerCase()) || b.excerpt.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <>
      <Helmet>
        <title>Blog | Daksh Cargo Packers & Movers</title>
        <meta name="description" content="Moving tips, packing guides and relocation advice from Daksh Cargo experts." />
      </Helmet>

      <div style={{ background:'#0F172A', padding:'80px 24px' }}>
        <div style={{ maxWidth:1280, margin:'0 auto' }}>
          <div style={{ display:'flex', alignItems:'center', gap:8, marginBottom:14, fontSize:13, color:'#64748b' }}>
            <Link to="/" style={{ color:'#64748b', textDecoration:'none' }}>Home</Link>
            <span>/</span><span style={{ color:'#fff' }}>Blog</span>
          </div>
          <motion.h1 initial={{ opacity:0, y:20 }} animate={{ opacity:1, y:0 }} style={{ fontWeight:900, color:'#fff', fontSize:'clamp(2rem,4vw,3.2rem)', marginBottom:10 }}>Moving Tips &amp; Guides</motion.h1>
          <p style={{ color:'#94a3b8', fontSize:16 }}>Expert advice to make every move smooth and stress-free.</p>
        </div>
      </div>

      <section style={{ padding:'56px 24px', background:'#F8FAFC' }}>
        <div style={{ maxWidth:1280, margin:'0 auto' }}>
          {/* Search + filter */}
          <div style={{ display:'flex', flexWrap:'wrap', gap:12, marginBottom:32, alignItems:'center' }}>
            <div style={{ position:'relative', flex:'1 1 240px', maxWidth:360 }}>
              <FaSearch style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'#94a3b8', fontSize:13 }} />
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search articles..."
                style={{ width:'100%', border:'1.5px solid #e2e8f0', borderRadius:12, padding:'11px 14px 11px 40px', fontSize:14, background:'#fff', outline:'none', fontFamily:'inherit', transition:'border-color 0.2s' }}
                onFocus={e=>e.target.style.borderColor='#2563EB'} onBlur={e=>e.target.style.borderColor='#e2e8f0'} />
            </div>
            <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
              {CATS.map(c => (
                <button key={c} onClick={()=>setCat(c)}
                  style={{ padding:'8px 16px', borderRadius:99, border:'none', fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit', transition:'all 0.2s',
                    background: cat===c ? '#0F172A':'#fff', color: cat===c ? '#fff':'#475569',
                    boxShadow: cat===c ? '0 4px 14px rgba(15,23,42,0.25)':'0 1px 4px rgba(0,0,0,0.06)',
                  }}>{c}</button>
              ))}
            </div>
          </div>

          <p style={{ fontSize:13, color:'#94a3b8', marginBottom:24 }}>{filtered.length} article{filtered.length!==1?'s':''} found</p>

          {filtered.length > 0 ? (
            <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(300px,1fr))', gap:24 }}>
              {filtered.map((blog, i) => {
                const cat2 = CAT_COLORS[blog.category] || { bg:'#f1f5f9', color:'#475569' };
                return (
                  <motion.article key={blog.id} initial={{ opacity:0, y:24 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{ duration:0.4, delay:i*0.07 }}
                    style={{ background:'#fff', borderRadius:20, overflow:'hidden', border:'1px solid #f1f5f9', boxShadow:'0 2px 12px rgba(0,0,0,0.04)', transition:'transform 0.25s, box-shadow 0.25s', display:'flex', flexDirection:'column' }}
                    onMouseEnter={e=>{ e.currentTarget.style.transform='translateY(-6px)'; e.currentTarget.style.boxShadow='0 20px 48px rgba(37,99,235,0.10)'; }}
                    onMouseLeave={e=>{ e.currentTarget.style.transform='none'; e.currentTarget.style.boxShadow='0 2px 12px rgba(0,0,0,0.04)'; }}>
                    <div style={{ position:'relative', height:200, overflow:'hidden', background:'#e2e8f0' }}>
                      <img src={blog.image} alt={blog.title} loading="lazy" style={{ width:'100%', height:'100%', objectFit:'cover', transition:'transform 0.5s' }}
                        onMouseEnter={e=>e.currentTarget.style.transform='scale(1.07)'}
                        onMouseLeave={e=>e.currentTarget.style.transform='none'} />
                      <div style={{ position:'absolute', inset:0, background:'linear-gradient(to top,rgba(0,0,0,0.25) 0%,transparent 60%)' }} />
                      <span style={{ position:'absolute', top:12, left:12, background:cat2.bg, color:cat2.color, fontSize:10, fontWeight:700, padding:'4px 10px', borderRadius:99 }}>{blog.category}</span>
                    </div>
                    <div style={{ padding:'20px', display:'flex', flexDirection:'column', flex:1 }}>
                      <div style={{ display:'flex', gap:12, fontSize:11, color:'#94a3b8', marginBottom:10, flexWrap:'wrap' }}>
                        <span style={{ display:'flex', alignItems:'center', gap:4 }}><FaUser style={{ fontSize:9 }} />{blog.author}</span>
                        <span style={{ display:'flex', alignItems:'center', gap:4 }}><FaClock style={{ fontSize:9 }} />{blog.readTime}</span>
                        <span>{blog.date}</span>
                      </div>
                      <h3 style={{ fontWeight:800, color:'#0F172A', fontSize:15, lineHeight:1.45, marginBottom:8, flex:1, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{blog.title}</h3>
                      <p style={{ color:'#64748b', fontSize:12, lineHeight:1.7, marginBottom:14, display:'-webkit-box', WebkitLineClamp:2, WebkitBoxOrient:'vertical', overflow:'hidden' }}>{blog.excerpt}</p>
                      <Link to={`/blogs/${blog.slug}`} style={{ display:'inline-flex', alignItems:'center', gap:6, fontSize:13, fontWeight:700, color:'#2563EB', textDecoration:'none' }}
                        onMouseEnter={e=>e.currentTarget.style.color='#f97316'}
                        onMouseLeave={e=>e.currentTarget.style.color='#2563EB'}>
                        Read Article <FaArrowRight style={{ fontSize:10 }} />
                      </Link>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          ) : (
            <div style={{ textAlign:'center', padding:'64px 0' }}>
              <div style={{ fontSize:48, marginBottom:12 }}>📝</div>
              <h3 style={{ fontWeight:700, color:'#0F172A', marginBottom:6 }}>No articles found</h3>
              <p style={{ color:'#94a3b8' }}>Try a different search term or category.</p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
