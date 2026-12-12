import React,{useEffect,useMemo,useState,createContext,useContext} from 'react';
import {Routes,Route,Link,Navigate,useNavigate,useParams,useLocation} from 'react-router-dom';
import {Search,ShoppingBag,Heart,User,Menu,X,ArrowUpRight,ArrowRight,ArrowLeft,SlidersHorizontal,Star,Plus,Minus,Trash2,Check,ChevronDown,Package,LogOut,LayoutDashboard,Users,Tag,Truck,ShieldCheck,Bot,Send,MessageCircle} from 'lucide-react';
import {products,categories,sportCategories,categoryCards,money} from './data';

const Store=createContext(null);
const useStore=()=>useContext(Store);

const sportImages={
 Cricket:'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=900&q=85&auto=format&fit=crop',
 Football:'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=900&q=85&auto=format&fit=crop',
 Basketball:'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=900&q=85&auto=format&fit=crop',
 Badminton:'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=900&q=85&auto=format&fit=crop',
 Tennis:'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=900&q=85&auto=format&fit=crop',
 Cycling:'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=900&q=85&auto=format&fit=crop',
 Swimming:'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=900&q=85&auto=format&fit=crop',
 'Outdoor & Adventure':'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=900&q=85&auto=format&fit=crop'
};
const sportTileStyle=c=>({'--sport-image':`url(\"${sportImages[c]}\")`});

const productPhotoFallbacks = [
 {match:/cricket|batting|wicket|stumps/i, urls:[
  'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1000&q=88&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1540745100709-3e1e7e6d4e3f?w=1000&q=88&auto=format&fit=crop'
 ]},
 {match:/football|soccer|boot|training bib/i, urls:[
  'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1000&q=88&auto=format&fit=crop'
 ]},
 {match:/basketball|hoop/i, urls:[
  'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=1000&q=88&auto=format&fit=crop'
 ]},
 {match:/badminton|shuttle|racket|tennis/i, urls:[
  'https://images.unsplash.com/photo-1626224583764-f87db24ac4ea?w=1000&q=88&auto=format&fit=crop'
 ]},
 {match:/running|shoe|trainer|sneaker/i, urls:[
  'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000&q=88&auto=format&fit=crop'
 ]},
 {match:/tee|shirt|jersey|shorts|wear|clothing|sock|cap|glove/i, urls:[
  'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=1000&q=88&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1000&q=88&auto=format&fit=crop'
 ]},
 {match:/dumbbell|kettlebell|resistance|gripper|fitness|gym|weight|rope/i, urls:[
  'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=1000&q=88&auto=format&fit=crop',
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1000&q=88&auto=format&fit=crop'
 ]},
 {match:/bottle|hydration/i, urls:[
  'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1000&q=88&auto=format&fit=crop'
 ]},
 {match:/bag|backpack|duffel/i, urls:[
  'https://images.unsplash.com/photo-1622560480654-d96214fdc887?w=1000&q=88&auto=format&fit=crop'
 ]},
 {match:/swim|goggle/i, urls:[
  'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=1000&q=88&auto=format&fit=crop'
 ]},
 {match:/cycling|helmet|bike/i, urls:[
  'https://images.unsplash.com/photo-1517649763962-0c623066013b?w=1000&q=88&auto=format&fit=crop'
 ]},
 {match:/outdoor|trail|hiking|camp/i, urls:[
  'https://images.unsplash.com/photo-1472396961693-142e6e269027?w=1000&q=88&auto=format&fit=crop'
 ]}
];
function fallbackPhotos(alt){
 const match=productPhotoFallbacks.find(item=>item.match.test(alt||''));
 return match?.urls || [
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1000&q=88&auto=format&fit=crop'
 ];
}
function SafeImage({src,alt='',className='',...props}){
 const fallbacks=useMemo(()=>fallbackPhotos(alt),[alt]);
 const candidates=useMemo(()=>{
  const original=typeof src==='string' && !/\.svg(?:$|[?#])/i.test(src) ? [src] : [];
  return [...original,...fallbacks];
 },[src,fallbacks]);
 const [attempt,setAttempt]=useState(0);
 useEffect(()=>setAttempt(0),[src,alt]);
 if(attempt>=candidates.length) return null;
 const active=candidates[attempt];
 return <img src={active} alt={alt} className={className} onError={()=>setAttempt(n=>n+1)} {...props}/>;
}

// Products with photographed colour variants use their exact image URL.
// Other catalogue items receive a consistent visual colour treatment so the
// selected swatch always changes the product image instead of only its label.
function variantImageStyle(product,color){
  // Never hue-shift an entire lifestyle photo: that incorrectly recolours skin,
  // backgrounds and footwear. Only use a separately mapped product image.
  return {};
}
function Provider({children}){
 const [cart,setCart]=useState(()=>JSON.parse(localStorage.getItem('fg_cart')||'[]'));
 const [wish,setWish]=useState(()=>JSON.parse(localStorage.getItem('fg_wish')||'[]'));
 const [user,setUser]=useState(()=>JSON.parse(localStorage.getItem('fg_user')||'null'));
 const [orders,setOrders]=useState(()=>JSON.parse(localStorage.getItem('fg_orders')||'[]'));
 const [catalog,setCatalog]=useState(()=>{const saved=JSON.parse(localStorage.getItem('fg_catalog')||'null');if(!Array.isArray(saved))return products;const corrected=new Map(products.filter(p=>[54,113].includes(p.id)).map(p=>[p.id,p]));return saved.map(p=>{const fresh=corrected.get(p.id);return fresh?{...p,image:fresh.image,images:fresh.images}:p;});});
 const [coupon,setCoupon]=useState('');
 useEffect(()=>localStorage.setItem('fg_cart',JSON.stringify(cart)),[cart]);
 useEffect(()=>localStorage.setItem('fg_wish',JSON.stringify(wish)),[wish]);
 useEffect(()=>localStorage.setItem('fg_user',JSON.stringify(user)),[user]);
 useEffect(()=>localStorage.setItem('fg_orders',JSON.stringify(orders)),[orders]);
 useEffect(()=>localStorage.setItem('fg_catalog',JSON.stringify(catalog)),[catalog]);
 const add=(p,qty=1,size='M',color='Standard')=>setCart(old=>{const selected={...p,image:p.colorImages?.[color]||p.images?.[0]||p.image};const found=old.find(x=>x.id===p.id&&x.size===size&&x.color===color);return found?old.map(x=>x===found?{...x,qty:x.qty+qty}:x):[...old,{...selected,qty,size,color}]});
 const remove=(id,size)=>setCart(c=>c.filter(x=>!(x.id===id&&x.size===size)));
 const qty=(id,size,n)=>setCart(c=>c.map(x=>x.id===id&&x.size===size?{...x,qty:Math.max(1,n)}:x));
 const toggle=(p)=>setWish(w=>w.some(x=>x.id===p.id)?w.filter(x=>x.id!==p.id):[...w,p]);
 const clearCart=()=>setCart([]);
 const updateOrderStatus=(id,status)=>setOrders(old=>old.map(o=>o.id===id?{
   ...o,status,
   statusHistory:[...(o.statusHistory||[{status:o.status||'Placed',at:o.date||new Date().toLocaleDateString()}]),{status,at:new Date().toLocaleString()}]
 }:o));
 const value={cart,wish,user,setUser,orders,setOrders,products:catalog,setProducts:setCatalog,coupon,setCoupon,add,remove,qty,toggle,clearCart,updateOrderStatus};
 return <Store.Provider value={value}>{children}<GearAssistant/></Store.Provider>
}
function Reveal({children,className=''}){const [show,setShow]=useState(false);useEffect(()=>{const el=ref.current;const obs=new IntersectionObserver(([e])=>{if(e.isIntersecting){setShow(true);obs.disconnect()}},{threshold:.12});if(el)obs.observe(el);return()=>obs.disconnect()},[]);const ref=React.useRef(null);return <div ref={ref} className={`reveal ${show?'visible':''} ${className}`}>{children}</div>}
function ScrollProgress(){const [progress,setProgress]=useState(0);useEffect(()=>{const update=()=>{const max=document.documentElement.scrollHeight-window.innerHeight;setProgress(max>0?window.scrollY/max:0)};window.addEventListener('scroll',update,{passive:true});update();return()=>window.removeEventListener('scroll',update)},[]);return <div className="scroll-progress" style={{transform:`scaleX(${progress})`}} aria-hidden="true"/>}
function Header(){const s=useStore(),[open,setOpen]=useState(false);return <header className="header"><Link className="logo" to="/">FIT<span>GEAR</span><i>.</i></Link><nav className={open?'nav open':'nav'}><Link to="/shop">Shop</Link><Link to="/shop?category=Running%20Shoes">Running</Link><Link to="/shop?category=Gym%20Wear">Gym Wear</Link><Link to="/categories">Sports</Link><Link to="/shop?category=Accessories">Accessories</Link><Link to="/contact">Contact</Link>{s.user?.role==='admin'&&<Link to="/admin">Admin dashboard</Link>}<div className="mobile-actions"><Link to="/profile">Account</Link></div></nav><div className="head-actions"><Link aria-label="Wishlist" to="/wishlist" className="icon-link"><Heart size={19}/><b>{s.wish.length}</b></Link><Link aria-label="Cart" to="/cart" className="icon-link"><ShoppingBag size={19}/><b>{s.cart.reduce((a,x)=>a+x.qty,0)}</b></Link><Link to={s.user?'/profile':'/login'} className="account-link"><User size={17}/><span>{s.user?'Account':'Sign in'}</span></Link><button className="menu-btn" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button></div></header>}
function Footer(){return <footer className="footer"><div className="footer-top"><Link className="logo" to="/">FIT<span>GEAR</span><i>.</i></Link><p>Built for the ones who move different.</p><Link className="circle-arrow" to="/shop"><ArrowUpRight/></Link></div><div className="footer-bottom"><span>© 2026 FIT GEAR. ALL RIGHTS RESERVED.</span><span>PERFORMANCE × STREET CULTURE</span></div></footer>}
function Landing(){
 const s=useStore();
 const [activeSlide,setActiveSlide]=useState(0);
 const slides=[
  {eyebrow:'ENGINEERED FOR THE EVERYDAY ATHLETE',line1:'BUILT TO',line2:'BREAK LIMITS.',copy:'From the first warm-up to the final whistle. Find the gear that moves with you.',cta:'Explore the collection',image:'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?w=2200&q=92&auto=format&fit=crop'},
  {eyebrow:'NO SHORTCUTS. NO OFF DAYS.',line1:'EARN YOUR',line2:'NEXT LEVEL.',copy:'Performance essentials for the work nobody sees and the results everybody does.',cta:'Shop performance',image:'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=2200&q=92&auto=format&fit=crop'},
  {eyebrow:'MADE FOR EVERY KIND OF GAME',line1:'OWN YOUR',line2:'PLAYGROUND.',copy:'Cricket, football, court sports and everything in between. Your game starts here.',cta:'Find your sport',image:'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=2200&q=92&auto=format&fit=crop'}
 ];
 const changeSlide=(n)=>setActiveSlide((n+slides.length)%slides.length);
 useEffect(()=>{const timer=window.setInterval(()=>setActiveSlide(i=>(i+1)%slides.length),6500);return()=>window.clearInterval(timer)},[]);
 useEffect(()=>{const onKey=e=>{if(e.key==='ArrowRight')changeSlide(activeSlide+1);if(e.key==='ArrowLeft')changeSlide(activeSlide-1)};window.addEventListener('keydown',onKey);return()=>window.removeEventListener('keydown',onKey)},[activeSlide]);
 const slide=slides[activeSlide];
 return <><ScrollProgress/><Header/><main className="landing-experience">
  <section className="hero hero-premium">
   <div className="hero-image" key={activeSlide} style={{backgroundImage:`url(${slide.image})`}}/>
   <div className="hero-shade"/>
   <div className="hero-grain"/>
   <div className="hero-content hero-premium-content" key={`copy-${activeSlide}`}>
    <div className="eyebrow hero-eyebrow"><span/>{slide.eyebrow}</div>
    <h1>{slide.line1}<br/><em>{slide.line2}</em></h1>
    <p>{slide.copy}</p>
    <div className="hero-buttons"><Link className="btn btn-lime hero-cta" to={activeSlide===2?'/categories':'/shop'}>{slide.cta}<ArrowUpRight size={18}/></Link><a className="text-link" href="#collections">Discover the lineup <ArrowRight size={16}/></a></div>
    <div className="hero-proof"><span><b>01</b> PERFORMANCE FIRST</span><i/><span>BUILT FOR EVERY MOVE</span></div>
   </div>
   <div className="hero-bottomline"><span>01 — 03 / THE NEW STANDARD</span><div className="hero-slide-controls"><button aria-label="Previous slide" onClick={()=>changeSlide(activeSlide-1)}><ArrowLeft size={16}/></button>{slides.map((x,i)=><button key={i} aria-label={`Go to slide ${i+1}`} onClick={()=>changeSlide(i)} className={activeSlide===i?'active':''}></button>)}<button aria-label="Next slide" onClick={()=>changeSlide(activeSlide+1)}><ArrowRight size={16}/></button></div><a href="#story">SCROLL TO EXPLORE <span>↓</span></a></div>
   <div className="hero-vertical">TRAIN HARD. LIVE LOUD.</div>
   <div className="hero-index">F/G — 2026</div>
  </section>
  <div className="ticker" aria-label="Fit Gear values"><div className="ticker-track">{Array.from({length:2}).map((_,i)=><React.Fragment key={i}><span>MOVE WITH INTENT</span><b>✳</b><span>PLAY WITHOUT LIMITS</span><b>✳</b><span>BUILT FOR THE GRIND</span><b>✳</b><span>FIND YOUR EDGE</span><b>✳</b></React.Fragment>)}</div></div>
  <section id="story" className="manifesto section-pad"><Reveal><div className="eyebrow dark"><span/> THE FIT GEAR MINDSET</div><h2>NOT JUST WHAT<br/>YOU <em>WEAR.</em><br/>HOW YOU <em>MOVE.</em></h2></Reveal><Reveal className="manifesto-copy"><p>Performance doesn't clock out when the workout ends. Fit Gear brings together technical function and street-ready design for every version of you.</p><Link className="under-link" to="/shop">Find your gear <ArrowUpRight size={17}/></Link><div className="manifesto-stat"><strong>ALL</strong><span>SPORTS. ALL<br/>STYLES. ONE PLACE.</span></div></Reveal></section>
  <section id="collections" className="collections section-pad"><div className="section-heading"><div><div className="eyebrow"><span/> FIND YOUR LANE</div><h2>MADE TO <em>MOVE.</em></h2></div><Link className="under-link" to="/categories">Explore all categories <ArrowUpRight size={17}/></Link></div><div className="collection-grid"><Reveal><Link to="/shop?category=Running%20Shoes" className="collection-card c-run"><span>01 / RUN</span><strong>RUN<br/>YOUR<br/>RACE.</strong><i>Explore running <ArrowUpRight/></i></Link></Reveal><Reveal><Link to="/shop?category=Gym%20Wear" className="collection-card c-train"><span>02 / TRAIN</span><strong>BUILT<br/>FOR THE<br/>WORK.</strong><i>Explore training <ArrowUpRight/></i></Link></Reveal><Reveal><Link to="/shop?category=Sports%20T-Shirts" className="collection-card c-street"><span>03 / STREET</span><strong>OFF THE<br/>CLOCK.<br/>ON POINT.</strong><i>Explore streetwear <ArrowUpRight/></i></Link></Reveal></div></section>
  <section className="sport-browser section-pad"><div className="section-heading"><div><div className="eyebrow"><span/> MORE THAN THE GYM</div><h2>PLAY YOUR <em>SPORT.</em></h2></div><Link className="under-link" to="/categories">Explore all sports <ArrowUpRight size={17}/></Link></div><div className="sport-chip-grid">{sportCategories.map((c,i)=><Link key={c} to={`/shop?category=${encodeURIComponent(c)}`} className="sport-chip" style={sportTileStyle(c)}><span>0{i+1}</span><strong>{c}</strong><ArrowUpRight size={18}/></Link>)}</div></section>
  <section id="featured" className="featured section-pad"><div className="section-heading"><div><div className="eyebrow"><span/> THE ROTATION</div><h2>FRESH <em>ENERGY.</em></h2></div><Link className="under-link" to="/shop">Shop all products <ArrowUpRight size={17}/></Link></div><div className="product-grid">{s.products.slice(0,8).map((p,i)=><Reveal key={p.id} className={`product-reveal product-reveal-${i%4}`}><ProductCard p={p}/></Reveal>)}</div></section>
  <section className="brand-values section-pad"><Reveal><div className="eyebrow"><span/> THE FIT GEAR STANDARD</div><h2>GEAR UP.<br/><em>SHOW UP.</em></h2></Reveal><div className="value-grid"><Reveal><span>01</span><ShieldCheck/><h3>BUILT TO PERFORM</h3><p>Purposeful picks for training, competition and everyday movement.</p></Reveal><Reveal><span>02</span><Truck/><h3>READY WHEN YOU ARE</h3><p>A smoother shopping experience from discovery to delivery.</p></Reveal><Reveal><span>03</span><Heart/><h3>YOUR GAME. YOUR GEAR.</h3><p>Build a lineup that fits your sport, your style and your ambition.</p></Reveal></div></section>
  <section className="campaign"><div className="campaign-bg"></div><Reveal><div className="campaign-content"><div className="eyebrow"><span/> NO OFF SEASON</div><h2>YOUR PACE.<br/><em>YOUR RULES.</em></h2><Link className="btn btn-lime" to="/shop">Shop the drop <ArrowUpRight size={18}/></Link></div></Reveal><div className="campaign-stamp">FG<br/><span>EST. 2026</span></div></section>
 </main><Footer/></>
}
function ProductCard({p}){const s=useStore(),discount=p.old?Math.max(0,Math.round((1-p.price/p.old)*100)):0;return <article className="product-card"><div className="product-image"><Link to={`/product/${p.id}`}><SafeImage src={p.image} alt={p.name}/></Link><span className="discount">-{discount}%</span><button className={`wish-btn ${s.wish.some(x=>x.id===p.id)?'active':''}`} onClick={()=>s.toggle(p)} aria-label="Toggle wishlist"><Heart size={18} fill={s.wish.some(x=>x.id===p.id)?'currentColor':'none'}/></button><button className="quick-add" onClick={()=>s.add(p,1,p.sizes?.[0]||'One size',p.colorImages?Object.keys(p.colorImages)[0]:'Standard')}>QUICK ADD <Plus size={15}/></button></div><div className="product-info">{p.gender&&<span className={`audience-tag audience-${p.gender.toLowerCase()}`}>{p.gender} · {p.productType}</span>}<span className="brand">{p.brand}</span><Link to={`/product/${p.id}`} className="product-name">{p.name}</Link><div className="rating"><Star size={13} fill="currentColor"/> {p.rating} <span>({p.popularity} reviews)</span></div><div className="price-line"><strong>{money(p.price)}</strong><del>{money(p.old||p.price)}</del></div><Link className="view-link" to={`/product/${p.id}`}>View details <ArrowUpRight size={14}/></Link></div></article>}
function Shop(){
 const s=useStore(),loc=useLocation(),navigate=useNavigate(),params=new URLSearchParams(loc.search);
 const [search,setSearch]=useState(''),[cat,setCat]=useState(params.get('category')||'All'),[brand,setBrand]=useState('All'),[gender,setGender]=useState('All'),[rating,setRating]=useState('All'),[max,setMax]=useState(10000),[sort,setSort]=useState('featured'),[showAllCategories,setShowAllCategories]=useState(false);
 const resultsRef=React.useRef(null);
 useEffect(()=>{setCat(new URLSearchParams(loc.search).get('category')||'All')},[loc.search]);
 const brands=['All',...new Set(s.products.map(p=>p.brand))];
 const list=useMemo(()=>{let a=s.products.filter(p=>(cat==='All'||p.category===cat)&&(brand==='All'||p.brand===brand)&&(gender==='All'||p.gender===gender)&&(rating==='All'||p.rating>=Number(rating))&&p.price<=max&&(p.name+' '+p.brand+' '+p.category).toLowerCase().includes(search.toLowerCase()));if(sort==='low')a.sort((x,y)=>x.price-y.price);if(sort==='high')a.sort((x,y)=>y.price-x.price);if(sort==='popular')a.sort((x,y)=>y.popularity-x.popularity);if(sort==='new')a.sort((x,y)=>y.newest-x.newest);return a},[s.products,cat,brand,gender,rating,max,search,sort]);
 const selectCategory=(name)=>{
   setCat(name);
   navigate(name==='All'?'/shop':`/shop?category=${encodeURIComponent(name)}`,{replace:false});
   window.setTimeout(()=>resultsRef.current?.scrollIntoView({behavior:'smooth',block:'start'}),80);
 };
 const clear=()=>{setSearch('');setBrand('All');setGender('All');setRating('All');setMax(10000);setSort('featured');selectCategory('All')};
 const visibleCategoryCards=showAllCategories?categoryCards:categoryCards.slice(0,8);
 return <><Header/><main className="shop-page">
  <div className="shop-intro"><div><div className="eyebrow"><span/> THE FIT GEAR LINEUP</div><h1>GEAR UP. <em>GET OUT.</em></h1><p>Shop equipment and apparel for every sport, session and goal.</p></div><span className="shop-intro-count">{s.products.length} PICKS TO PLAY YOUR WAY</span></div>
  <section className="shop-category-section"><div className="category-section-heading"><div><span className="eyebrow"><span/> FIND YOUR GAME</span><h2>SHOP BY <em>CATEGORY.</em></h2><p className="category-helper">Choose a category to update the products below.</p></div><div className="category-heading-actions"><button className="category-reset" onClick={()=>selectCategory('All')}>VIEW ALL PRODUCTS <ArrowUpRight size={15}/></button><button className="category-expand" onClick={()=>setShowAllCategories(v=>!v)}>{showAllCategories?'SHOW LESS':'SHOW ALL 16'} <ChevronDown size={15} className={showAllCategories?'rotate':''}/></button></div></div>
   <div className="shop-category-grid">{visibleCategoryCards.map((c,i)=><button key={c.name} aria-pressed={cat===c.name} className={`shop-category-card ${cat===c.name?'active':''}`} onClick={()=>selectCategory(c.name)}><img src={c.image} alt={`${c.name} category`} loading="lazy"/><span className="shop-category-shade"/><span className="shop-category-index">{String(i+1).padStart(2,'0')}</span><span className="shop-category-copy"><strong>{c.name}</strong><small>{c.note}</small></span><span className="shop-category-action">{cat===c.name?'SELECTED':'VIEW GEAR'} <ArrowUpRight size={15}/></span></button>)}</div>
  </section>
  <div className="shop-layout" ref={resultsRef}><aside className="filters"><div className="filter-title"><SlidersHorizontal size={17}/> FILTERS <button onClick={clear}>CLEAR ALL</button></div><label>Brand</label><select value={brand} onChange={e=>setBrand(e.target.value)}>{brands.map(b=><option key={b}>{b}</option>)}</select>{cat==='Gym Wear'&&<><label>Shop by fit</label><select value={gender} onChange={e=>setGender(e.target.value)}><option value='All'>Men & Women</option><option value='Men'>Men</option><option value='Women'>Women</option><option value='Unisex'>Unisex</option></select></>}<label>Minimum rating</label><select value={rating} onChange={e=>setRating(e.target.value)}><option value="All">Any rating</option><option value="4">4+ stars</option><option value="4.5">4.5+ stars</option></select><label>Maximum price · {money(max)}</label><input type="range" min="500" max="10000" step="250" value={max} onChange={e=>setMax(+e.target.value)}/><div className="filter-price-labels"><span>₹500</span><span>₹10,000</span></div></aside>
   <section className="shop-results"><div className="shop-toolbar"><div><span className="eyebrow"><span/> {cat==='All'?'CURATED FOR YOUR NEXT MOVE':`BROWSING ${cat.toUpperCase()}`}</span><h2>{cat==='All'?'ALL GEAR':cat.toUpperCase()} <small>({list.length} {list.length===1?'item':'items'})</small></h2>{cat!=='All'&&<button className="active-category-clear" onClick={()=>selectCategory('All')}>Clear category <X size={13}/></button>}</div><div className="toolbar-controls"><div className="searchbox"><Search size={17}/><input placeholder="Search the collection" value={search} onChange={e=>setSearch(e.target.value)}/></div><select value={sort} onChange={e=>setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="popular">Most popular</option><option value="new">Newest arrivals</option></select></div></div>{list.length?<div className="product-grid">{list.map(p=><ProductCard key={p.id} p={p}/>)}</div>:<div className="empty"><h3>NO MATCHES FOUND.</h3><p>Try adjusting your filters.</p><button className="btn btn-lime" onClick={clear}>Clear filters</button></div>}</section></div>
 </main><Footer/></>
}
function Product(){const {id}=useParams(),s=useStore(),p=s.products.find(x=>x.id===Number(id)),[image,setImage]=useState(0),[size,setSize]=useState(p?.sizes[0]||'M'),[color,setColor]=useState(p?.colorImages?Object.keys(p.colorImages)[0]:'Standard'),[qty,setQty]=useState(1);const nav=useNavigate();useEffect(()=>{window.scrollTo({top:0,left:0,behavior:'auto'});setImage(0);setColor(p?.colorImages?Object.keys(p.colorImages)[0]:'Standard');setSize(p?.sizes?.[0]||'M');setQty(1)},[id]);if(!p)return <><Header/><div className="empty"><h2>PRODUCT NOT FOUND</h2><Link to="/shop">Back to shop</Link></div></>;return <><Header/><main className="detail-page"><div className="breadcrumbs"><Link to="/">Home</Link> / <Link to="/shop">Shop</Link> / {p.name}</div><div className="detail-grid"><div className="gallery"><div className="thumbs">{p.images.map((im,i)=><button className={image===i?'on':''} onClick={()=>setImage(i)} key={im}><SafeImage src={i===0?(p.colorImages?.[color]||im):im} alt={`${p.name} view ${i+1}`} style={variantImageStyle(p,color)}/></button>)}</div><div className="main-product-image"><SafeImage src={p.colorImages?.[color]||p.images[image]} alt={`${p.name} in ${color}`} style={variantImageStyle(p,color)}/></div></div><div className="detail-copy"><div className="eyebrow"><span/> {p.brand}</div><h1>{p.name}</h1>{p.gender&&<div className="product-audience">{p.gender} · {p.productType}</div>}<div className="rating"><Star size={14} fill="currentColor"/> {p.rating} <span>· 120 verified reviews</span></div><div className="detail-price"><strong>{money(p.price)}</strong><del>{money(p.old)}</del><span>-{Math.round((1-p.price/p.old)*100)}%</span></div><p>{p.description}</p><div className="stock"><span/> {p.stock>0?`In stock · ${p.stock} available`:'Out of stock'}</div><label>SIZE</label><div className="size-row">{p.sizes.map(x=><button className={size===x?'chosen':''} onClick={()=>setSize(x)} key={x}>{x}</button>)}</div>{p.colorImages&&<><label>COLOR — {color}</label><div className="color-row">{Object.keys(p.colorImages).map(x=><button key={x} className={color===x?'chosen':''} onClick={()=>{setColor(x);setImage(0)}}>{x}</button>)}</div></>}<label>QUANTITY</label><div className="quantity"><button onClick={()=>setQty(Math.max(1,qty-1))}><Minus size={15}/></button><b>{qty}</b><button onClick={()=>setQty(qty+1)}><Plus size={15}/></button></div><div className="detail-actions"><button className="btn btn-lime" onClick={()=>s.add(p,qty,size,color)}>Add to cart <ShoppingBag size={17}/></button><button className="btn btn-outline" onClick={()=>{s.add(p,qty,size,color);nav('/checkout')}}>Buy now <ArrowUpRight size={17}/></button><button className="wish-btn detail-wish" onClick={()=>s.toggle(p)}><Heart/></button></div><div className="assurances"><span><Truck/> Fast delivery</span><span><ShieldCheck/> Secure checkout demo</span></div><div className="description-block"><h3>BUILT FOR MOVEMENT</h3><p>{p.description} Designed to take you from training sessions to everyday life.</p></div></div></div><section className="related"><div className="section-heading"><h2>YOU MAY ALSO <em>LIKE.</em></h2></div><div className="product-grid">{s.products.filter(x=>x.id!==p.id).slice(0,4).map(x=><ProductCard p={x} key={x.id}/>)}</div></section></main><Footer/></>}
function Cart(){const s=useStore(),subtotal=s.cart.reduce((a,x)=>a+x.price*x.qty,0);return <><Header/><main className="simple-page"><div className="eyebrow"><span/> YOUR SELECTION</div><h1>YOUR <em>CART.</em></h1>{!s.cart.length?<div className="empty"><ShoppingBag size={38}/><h3>YOUR BAG IS WAITING.</h3><p>Find something that moves you.</p><Link className="btn btn-lime" to="/shop">Explore products</Link></div>:<div className="cart-layout"><div className="cart-items">{s.cart.map(x=><div className="cart-row" key={x.id+x.size}><SafeImage src={x.image} alt={x.name}/><div className="cart-item-copy"><span className="brand">{x.brand}</span><h3>{x.name}</h3><small>Size: {x.size} · Color: {x.color}</small><strong>{money(x.price)}</strong><div className="quantity"><button onClick={()=>s.qty(x.id,x.size,x.qty-1)}><Minus size={14}/></button>{x.qty}<button onClick={()=>s.qty(x.id,x.size,x.qty+1)}><Plus size={14}/></button></div></div><button className="remove" onClick={()=>s.remove(x.id,x.size)}><Trash2/></button></div>)}</div><OrderSummary subtotal={subtotal}/></div>}</main><Footer/></>}
function OrderSummary({subtotal}){const s=useStore(),[code,setCode]=useState(s.coupon),[msg,setMsg]=useState('');const valid=['FIT20','MOVE10','GEAR15'];const discount=valid.includes(code.toUpperCase())?subtotal*(code.toUpperCase()==='FIT20'?.2:code.toUpperCase()==='MOVE10'?.1:.15):0;const apply=()=>{if(valid.includes(code.toUpperCase())){s.setCoupon(code.toUpperCase());setMsg('Coupon applied successfully.')}else setMsg('That code is not valid. Try FIT20, MOVE10 or GEAR15.')};return <aside className="summary"><h3>ORDER SUMMARY</h3><div><span>Subtotal</span><b>{money(subtotal)}</b></div><div><span>Discount</span><b className="green">−{money(discount)}</b></div><div><span>Shipping</span><b>{subtotal>2999?'FREE':money(99)}</b></div><div className="coupon-stack"><select aria-label="Choose a coupon" value={valid.includes(code.toUpperCase())?code.toUpperCase():''} onChange={e=>{setCode(e.target.value);setMsg('')}}><option value="">Choose a coupon</option><option value="FIT20">FIT20 · 20% off</option><option value="MOVE10">MOVE10 · 10% off</option><option value="GEAR15">GEAR15 · 15% off</option></select><div className="coupon"><input placeholder="Or type coupon code" value={code} onChange={e=>{setCode(e.target.value);setMsg('')}}/><button onClick={apply}>APPLY</button></div></div>{msg&&<small className={discount?'green':''}>{msg}</small>}<div className="summary-total"><span>Total</span><strong>{money(subtotal-discount+(subtotal>2999||!subtotal?0:99))}</strong></div><Link className="btn btn-lime full" to="/checkout">Proceed to checkout <ArrowRight size={17}/></Link><p className="muted">Demo checkout · No real payment will be collected.</p></aside>}
function Checkout(){const s=useStore(),nav=useNavigate(),subtotal=s.cart.reduce((a,x)=>a+x.price*x.qty,0),[name,setName]=useState(s.user?.name||''),[email,setEmail]=useState(s.user?.email||''),[phone,setPhone]=useState(''),[address,setAddress]=useState(''),[payment,setPayment]=useState('UPI'),[code,setCode]=useState(s.coupon||''),[done,setDone]=useState(false);const activeCode=code.toUpperCase();const discount=['FIT20','MOVE10','GEAR15'].includes(activeCode)?subtotal*(activeCode==='FIT20'?.2:activeCode==='MOVE10'?.1:.15):0,total=subtotal-discount+(subtotal>2999?0:99);const place=()=>{if(!s.cart.length||!name||!email||!address||!phone){alert('Please complete your details and add products to your cart.');return}const placedAt=new Date().toLocaleString();
 const order={id:'FG'+Date.now().toString().slice(-7),date:new Date().toLocaleDateString(),items:s.cart,total,payment,status:'Placed',name,email,phone,address,
 statusHistory:[{status:'Placed',at:placedAt}]};s.setOrders([order,...s.orders]);s.clearCart();setDone(true)};if(done)return <><Header/><main className="empty success"><div className="success-icon"><Check/></div><div className="eyebrow"><span/> ORDER PLACED</div><h1>YOU'RE <em>ALL SET.</em></h1><p>Your demo order has been placed successfully. Track its progress from your order history.</p><Link to="/orders" className="btn btn-lime">Track your order</Link></main><Footer/></>;return <><Header/><main className="simple-page"><div className="eyebrow"><span/> ALMOST THERE</div><h1>CHECK <em>OUT.</em></h1><div className="checkout-layout"><div className="checkout-form"><h3>DELIVERY DETAILS</h3><div className="form-grid"><label>Full name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name"/></label><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com"/></label><label>Phone number<input value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Mobile number"/></label><label className="wide">Delivery address<textarea value={address} onChange={e=>setAddress(e.target.value)} placeholder="House / street / city / PIN code"/></label></div><h3>PAYMENT METHOD</h3><div className="payment-options">{['UPI','Card','Cash on delivery','Net banking'].map(x=><button className={payment===x?'selected':''} onClick={()=>setPayment(x)} key={x}>{x}</button>)}</div><p className="muted">Payment is simulated for this frontend demo. No real transaction occurs.</p><button className="btn btn-lime" onClick={place}>Place demo order <ArrowRight size={17}/></button></div><aside className="summary"><h3>YOUR ORDER</h3>{s.cart.map(x=><div key={x.id}><span>{x.name} × {x.qty}</span><b>{money(x.price*x.qty)}</b></div>)}<div className="coupon-stack"><select value={['FIT20','MOVE10','GEAR15'].includes(code.toUpperCase())?code.toUpperCase():''} onChange={e=>{setCode(e.target.value);s.setCoupon(e.target.value)}}><option value="">Choose a coupon</option><option value="FIT20">FIT20 · 20% off</option><option value="MOVE10">MOVE10 · 10% off</option><option value="GEAR15">GEAR15 · 15% off</option></select><div className="coupon"><input value={code} onChange={e=>setCode(e.target.value.toUpperCase())} placeholder="Or type coupon code"/><button onClick={()=>s.setCoupon(code.toUpperCase())}>APPLY</button></div></div><div><span>Discount</span><b className="green">−{money(discount)}</b></div><div><span>Shipping</span><b>{subtotal>2999?'FREE':'₹99'}</b></div><div className="summary-total"><span>Total</span><strong>{money(total)}</strong></div></aside></div></main><Footer/></>}
function Auth(){
 const s=useStore(),nav=useNavigate(),isRegister=useLocation().pathname==='/register';
 const [email,setEmail]=useState(''),[password,setPassword]=useState(''),[name,setName]=useState(''),[error,setError]=useState('');
 const submit=e=>{
  e.preventDefault();setError('');
  const cleanEmail=email.trim().toLowerCase();
  // Shared sign-in: the account role is determined by the credentials, not a role selector.
  if(!isRegister&&cleanEmail==='admin@fitgear.com'){
   if(password!=='FitGear@2026'){setError('The email or password is incorrect.');return;}
   s.setUser({name:'Fit Gear Admin',email:cleanEmail,role:'admin'});
   nav('/admin');return;
  }
  if(!email.trim()||!password){setError('Enter your email and password.');return;}
  s.setUser({name:name||email.trim().split('@')[0],email:email.trim(),role:'customer'});
  nav('/shop');
 };
 return <><Header/><main className="auth-page auth-unified">
  <div className="auth-visual"><div className="eyebrow"><span/> WELCOME TO THE MOVEMENT</div><h1>FIND YOUR<br/><em>NEXT LEVEL.</em></h1><p>Your next favourite is one move away.</p><div className="auth-visual-note"><ShieldCheck size={17}/> BUILT FOR EVERY MOVE</div></div>
  <form className="auth-form" onSubmit={submit}>
   <div className="eyebrow"><span/> {isRegister?'CREATE YOUR ACCOUNT':'FIT GEAR ACCESS'}</div>
   <h2>{isRegister?'JOIN THE MOVEMENT.':'WELCOME BACK.'}</h2>
   {isRegister&&<label>Full name<input value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" required/></label>}
   <label>Email address<input type="email" required value={email} onChange={e=>{setEmail(e.target.value);setError('')}} placeholder="you@example.com" autoComplete="username"/></label>
   <label>Password<input type="password" required value={password} onChange={e=>{setPassword(e.target.value);setError('')}} placeholder="Enter password" autoComplete={isRegister?'new-password':'current-password'}/></label>
   {error&&<p className="auth-error" role="alert">{error}</p>}
   <button className="btn btn-lime full" type="submit">{isRegister?'Create account':'Sign in'} <ArrowRight size={17}/></button>
   {!isRegister&&<div className="auth-switch"><span>New around here?</span> <Link to="/register">Create account</Link></div>}
   {isRegister&&<div className="auth-switch"><span>Already have an account?</span> <Link to="/login">Sign in</Link></div>}
  </form>
 </main><Footer/></>
}
function Profile(){const s=useStore(),nav=useNavigate();if(!s.user)return <Auth/>;return <><Header/><main className="simple-page"><div className="eyebrow"><span/> YOUR SPACE</div><h1>MY <em>ACCOUNT.</em></h1><div className="profile-layout"><aside className="profile-menu"><div className="avatar">{s.user.name?.[0]?.toUpperCase()}</div><h3>{s.user.name}</h3><p>{s.user.email}</p><Link to="/wishlist"><Heart/> My wishlist ({s.wish.length})</Link><Link to="/cart"><ShoppingBag/> My cart ({s.cart.length})</Link><button onClick={()=>{s.setUser(null);nav('/')}}><LogOut/> Logout</button></aside><section className="orders"><div className="section-heading"><h2>MY ORDERS</h2><Link className="text-link" to="/orders">VIEW ORDER HISTORY <ArrowUpRight size={15}/></Link></div>{s.orders.length?s.orders.slice(0,3).map(o=><div className="order-card" key={o.id}><div><b>{o.id}</b><small>{o.date} · {o.payment}</small></div><strong>{money(o.total)}</strong><span className="order-status">{o.status}</span><Link to="/orders" className="order-view-link">TRACK</Link></div>):<div className="empty compact"><Package/><h3>NO ORDERS YET.</h3><Link to="/shop" className="under-link">Start exploring <ArrowRight size={15}/></Link></div>}</section></div></main><Footer/></>}

const TRACK_STEPS=['Placed','Confirmed','Packed','Shipped','Out for delivery','Delivered'];
function Orders(){
 const s=useStore();
 const [expanded,setExpanded]=useState(null);
 if(!s.user)return <Auth/>;
 const visibleOrders=s.orders.filter(o=>!o.email||o.email===s.user.email);
 const progress=(status)=>status==='Cancelled'?-1:TRACK_STEPS.indexOf(status||'Placed');
 const advance=(order)=>{
   const i=progress(order.status);
   if(i>=0&&i<TRACK_STEPS.length-1)s.updateOrderStatus(order.id,TRACK_STEPS[i+1]);
 };
 return <><Header/><main className="simple-page orders-page">
  <div className="eyebrow"><span/> YOUR PURCHASES</div><h1>ORDER <em>HISTORY.</em></h1>
  <p className="page-intro">Every order, every update. Follow your gear from checkout to your doorstep.</p>
  {!visibleOrders.length?<div className="empty"><Package size={38}/><h3>NO ORDERS YET.</h3><p>Your placed orders and delivery updates will appear here.</p><Link className="btn btn-lime" to="/shop">Explore products</Link></div>:
  <div className="order-history-list">{visibleOrders.map(o=>{
    const step=progress(o.status),cancelled=step===-1;
    return <article className="tracking-card" key={o.id}>
      <div className="tracking-card-head"><div><span className="eyebrow"><span/> ORDER {o.id}</span><h2>{o.date}</h2><small>{o.items?.length||0} product line(s) · {o.payment} · {o.name}</small></div><div className="tracking-total"><strong>{money(o.total)}</strong><span className={cancelled?'cancelled':'order-status'}>{o.status||'Placed'}</span></div></div>
      <div className="tracking-items">{(o.items||[]).map((it,i)=><div className="tracking-item" key={`${it.id}-${i}`}><SafeImage src={it.image} alt={it.name}/><div><b>{it.name}</b><small>{it.brand} · Qty {it.qty} · {it.size||'One size'}</small></div><strong>{money(it.price*it.qty)}</strong></div>)}</div>
      <div className="tracking-progress">{TRACK_STEPS.map((st,i)=><div className={`tracking-step ${!cancelled&&i<=step?'done':''} ${!cancelled&&i===step?'current':''}`} key={st}><span className="tracking-dot">{!cancelled&&i<step?'✓':i+1}</span><small>{st}</small></div>)}</div>
      <div className="tracking-card-foot"><span>Last update: {(o.statusHistory||[]).slice(-1)[0]?.at||o.date}</span><div><button className="tracking-toggle" onClick={()=>setExpanded(expanded===o.id?null:o.id)}>{expanded===o.id?'HIDE':'VIEW'} UPDATES <ChevronDown size={14}/></button>{step>=0&&step<TRACK_STEPS.length-1&&<button className="btn btn-lime tracking-advance" onClick={()=>advance(o)}>SIMULATE NEXT UPDATE <ArrowRight size={14}/></button>}</div></div>
      {expanded===o.id&&<div className="tracking-history">{(o.statusHistory||[{status:o.status||'Placed',at:o.date}]).map((h,i)=><div key={i}><span className="history-mark"/><b>{h.status}</b><small>{h.at}</small></div>)}</div>}
      {cancelled&&<p className="cancelled-note">This order has been cancelled.</p>}
    </article>
  })}</div>}
 </main><Footer/></>;
}

function Wishlist(){const s=useStore();return <><Header/><main className="simple-page"><div className="eyebrow"><span/> SAVED FOR LATER</div><h1>YOUR <em>WISHLIST.</em></h1>{s.wish.length?<div className="product-grid">{s.wish.map(p=><ProductCard p={p} key={p.id}/>)}</div>:<div className="empty"><Heart/><h3>NOTHING SAVED. YET.</h3><Link className="btn btn-lime" to="/shop">Explore products</Link></div>}</main><Footer/></>}
function Admin(){
 const s=useStore();
 const [tab,setTab]=useState('overview');
 const items=s.products;
 const setItems=s.setProducts;
 const [orders,setOrders]=useState(s.orders);
 const [newProduct,setNewProduct]=useState({name:'',brand:'FIT GEAR',category:'Cricket',price:'',stock:'10',image:'',imageFileName:''});
 useEffect(()=>setOrders(s.orders),[s.orders]);
 if(s.user?.role!=='admin')return <Navigate to="/login" replace/>;
 const revenue=orders.filter(o=>o.status!=='Cancelled').reduce((a,o)=>a+Number(o.total||0),0);
 const customers=[...new Map(orders.filter(o=>o.email).map(o=>[o.email,{name:o.name,email:o.email,orders:orders.filter(x=>x.email===o.email).length}])).values()];
 const changeStatus=(id,status)=>{const next=orders.map(o=>o.id===id?{...o,status,statusHistory:[...(o.statusHistory||[{status:o.status||'Placed',at:o.date||'Previously'}]),{status,at:new Date().toLocaleString()}]}:o);setOrders(next);s.setOrders(next)};
 const addProduct=e=>{e.preventDefault();const image=(newProduct.image||'').trim();if(!image){window.alert('Add a product image by dropping a file or entering an image URL.');return;}const p={id:Date.now(),name:newProduct.name,brand:newProduct.brand,category:newProduct.category,price:Number(newProduct.price),old:Number(newProduct.price),stock:Number(newProduct.stock),image,images:[image],sizes:['One size'],colors:[],rating:4.5,popularity:0,description:`${newProduct.name} from ${newProduct.brand}.`};setItems(old=>[p,...old]);setNewProduct({name:'',brand:'FIT GEAR',category:'Cricket',price:'',stock:'10',image:'',imageFileName:''})};
 const handleProductImage=async file=>{if(!file)return;if(!file.type.startsWith('image/')){window.alert('Please choose an image file.');return;}if(file.size>12*1024*1024){window.alert('Please choose an image smaller than 12 MB.');return;}try{const data=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=reject;reader.onload=()=>resolve(reader.result);reader.readAsDataURL(file)});const image=await new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>{const max=1200,scale=Math.min(1,max/Math.max(img.width,img.height));const canvas=document.createElement('canvas');canvas.width=Math.round(img.width*scale);canvas.height=Math.round(img.height*scale);canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);resolve(canvas.toDataURL('image/jpeg',.82))};img.onerror=reject;img.src=data});setNewProduct(old=>({...old,image,imageFileName:file.name}));}catch{window.alert('Could not read that image. Try another file.')}};
 return <div className="admin-shell">
  <aside className="admin-sidebar"><Link className="logo" to="/">FIT<span>GEAR</span><i>.</i></Link><div className="admin-side-label">STORE MANAGEMENT</div>
   {[['overview','LayoutDashboard','Overview'],['products','Package','Products'],['orders','ShoppingBag','Orders'],['customers','Users','Customers']].map(([key,ic,label])=><button key={key} className={tab===key?'active':''} onClick={()=>setTab(key)}>{key==='overview'?<LayoutDashboard size={17}/>:key==='products'?<Package size={17}/>:key==='orders'?<ShoppingBag size={17}/>:<Users size={17}/>} {label}{key==='orders'&&orders.length>0?<b>{orders.length}</b>:null}</button>)}
   <div className="admin-sidebar-bottom"><Link to="/">← View storefront</Link><button onClick={()=>{s.setUser(null);window.location.href='/'}}><LogOut size={16}/> Log out</button></div>
  </aside>
  <main className="admin-main"><header className="admin-topbar"><div><span className="eyebrow"><span/> FIT GEAR / ADMIN</span><h1>{tab==='overview'?'STORE OVERVIEW':tab==='products'?'PRODUCT INVENTORY':tab==='orders'?'ORDER MANAGEMENT':'CUSTOMERS'}</h1></div><span className="admin-user"><span className="admin-avatar">A</span> Fit Gear Admin</span></header>
   {tab==='overview'&&<><div className="admin-stat-grid"><article><span>PRODUCTS</span><strong>{items.length}</strong><small>In your catalogue</small></article><article><span>TOTAL ORDERS</span><strong>{orders.length}</strong><small>All demo orders</small></article><article><span>GROSS REVENUE</span><strong>{money(revenue)}</strong><small>Excluding cancelled orders</small></article><article><span>LOW STOCK</span><strong>{items.filter(p=>Number(p.stock)<10).length}</strong><small>Below 10 units</small></article></div>
    <section className="admin-panel"><div className="admin-panel-head"><div><h2>RECENT ORDERS</h2><p>Monitor purchases and update delivery status.</p></div><button onClick={()=>setTab('orders')}>VIEW ALL <ArrowUpRight size={14}/></button></div>{orders.length?orders.slice(0,5).map(o=><div className="admin-order-row" key={o.id}><div><b>{o.id}</b><small>{o.name||o.email||'Customer'} · {o.date}</small></div><strong>{money(o.total)}</strong><span className="admin-status">{o.status||'Placed'}</span></div>):<p className="admin-empty">No orders yet. Test the storefront checkout to see orders here.</p>}</section>
    <section className="admin-panel"><div className="admin-panel-head"><div><h2>INVENTORY ALERTS</h2><p>Products that may need restocking.</p></div><button onClick={()=>setTab('products')}>MANAGE PRODUCTS <ArrowUpRight size={14}/></button></div>{items.filter(p=>Number(p.stock)<10).slice(0,6).map(p=><div className="admin-order-row" key={p.id}><div><b>{p.name}</b><small>{p.brand} · {p.category}</small></div><span className="warning">{p.stock} units left</span></div>)}{!items.some(p=>Number(p.stock)<10)&&<p className="admin-empty">All products are sufficiently stocked.</p>}</section>
   </>}
   {tab==='products'&&<><section className="admin-panel"><div className="admin-panel-head"><div><h2>ADD A PRODUCT</h2><p>Create a product entry in this browser's demo inventory.</p></div></div><form className="admin-product-form" onSubmit={addProduct}><input required placeholder="Product name" value={newProduct.name} onChange={e=>setNewProduct({...newProduct,name:e.target.value})}/><input required placeholder="Brand" value={newProduct.brand} onChange={e=>setNewProduct({...newProduct,brand:e.target.value})}/><select value={newProduct.category} onChange={e=>setNewProduct({...newProduct,category:e.target.value})}>{['Cricket','Football','Basketball','Badminton','Tennis','Running Shoes','Training Shoes','Sports T-Shirts','Gym Wear','Sports Shorts','Fitness Equipment','Gym Bags','Accessories','Cycling','Swimming','Outdoor & Adventure'].map(c=><option key={c}>{c}</option>)}</select><input required type="number" min="1" placeholder="Price (₹)" value={newProduct.price} onChange={e=>setNewProduct({...newProduct,price:e.target.value})}/><input type="number" min="0" placeholder="Stock" value={newProduct.stock} onChange={e=>setNewProduct({...newProduct,stock:e.target.value})}/><div className="admin-image-tools"><label className="image-dropzone" onDragOver={e=>{e.preventDefault();e.currentTarget.classList.add('drag-over')}} onDragLeave={e=>e.currentTarget.classList.remove('drag-over')} onDrop={e=>{e.preventDefault();e.currentTarget.classList.remove('drag-over');handleProductImage(e.dataTransfer.files?.[0])}}><input type="file" accept="image/*" onChange={e=>handleProductImage(e.target.files?.[0])}/><Package size={20}/><b>Drop product image here</b><small>or click to browse · JPG, PNG, WEBP · max 12 MB</small>{newProduct.imageFileName&&<strong>Selected: {newProduct.imageFileName}</strong>}</label><div className="image-url-or"><span>OR USE IMAGE URL</span><input className="admin-image-input" type="url" placeholder="https://..." value={newProduct.imageFileName?'':newProduct.image} onChange={e=>setNewProduct({...newProduct,image:e.target.value,imageFileName:''})}/></div>{newProduct.image&&<div className="admin-image-preview"><SafeImage src={newProduct.image} alt="Product preview"/><span>IMAGE PREVIEW</span></div>}</div><button className="btn btn-lime">ADD PRODUCT <Plus size={15}/></button></form></section><section className="admin-panel"><div className="admin-panel-head"><div><h2>ALL PRODUCTS ({items.length})</h2><p>Adjust stock or remove catalogue entries.</p></div></div>{items.map(p=><div className="admin-product-row" key={p.id}><SafeImage src={p.image} alt={p.name}/><div><b>{p.name}</b><small>{p.brand} · {p.category}</small></div><strong>{money(p.price)}</strong><div className="stock-controls"><button onClick={()=>setItems(old=>old.map(x=>x.id===p.id?{...x,stock:Math.max(0,Number(x.stock)-1)}:x))}>−</button><span>{p.stock} in stock</span><button onClick={()=>setItems(old=>old.map(x=>x.id===p.id?{...x,stock:Number(x.stock)+1}:x))}>+</button></div><button className="admin-remove" onClick={()=>setItems(old=>old.filter(x=>x.id!==p.id))}>REMOVE</button></div>)}</section></>}
   {tab==='orders'&&<section className="admin-panel"><div className="admin-panel-head"><div><h2>ALL ORDERS ({orders.length})</h2><p>Change a status here; the customer's tracking timeline updates too.</p></div></div>{orders.length?orders.map(o=><div className="admin-order-row admin-order-full" key={o.id}><div><b>{o.id}</b><small>{o.name||'Customer'} · {o.email||'No email'} · {o.date}</small></div><strong>{money(o.total)}</strong><select value={o.status||'Placed'} onChange={e=>changeStatus(o.id,e.target.value)}>{['Placed','Confirmed','Packed','Shipped','Out for delivery','Delivered','Cancelled'].map(st=><option key={st}>{st}</option>)}</select></div>):<p className="admin-empty">No orders yet. Orders placed through checkout will appear here.</p>}</section>}
   {tab==='customers'&&<section className="admin-panel"><div className="admin-panel-head"><div><h2>CUSTOMER DIRECTORY ({customers.length})</h2><p>Customers who have placed demo orders.</p></div></div>{customers.length?customers.map(c=><div className="admin-order-row" key={c.email}><div><b>{c.name||'Customer'}</b><small>{c.email}</small></div><span>{c.orders} order(s)</span></div>):<p className="admin-empty">Customer records appear after an order is placed.</p>}</section>}
  </main>
 </div>;
}
function Categories(){return <><Header/><main className="simple-page"><div className="eyebrow"><span/> FIND YOUR PLAY</div><h1>SHOP BY <em>SPORT.</em></h1><p className="page-intro">From the pitch to the court, find equipment and apparel for the way you play.</p><div className="sport-chip-grid category-page-grid">{sportCategories.map((c,i)=><Link key={c} to={`/shop?category=${encodeURIComponent(c)}`} className="sport-chip" style={sportTileStyle(c)}><span>0{i+1}</span><strong>{c}</strong><ArrowUpRight size={18}/></Link>)}</div><h2 className="category-subhead">TRAINING <em>ESSENTIALS.</em></h2><div className="category-link-grid">{categoryCards.slice(0,8).map((c,i)=><Link key={c.name} to={`/shop?category=${encodeURIComponent(c.name)}`} className="training-category-card"><img src={c.image} alt={`${c.name} category`} loading="lazy"/><span className="training-category-shade"/><span className="training-category-index">{String(i+1).padStart(2,'0')}</span><strong>{c.name}</strong><ArrowUpRight size={18}/></Link>)}</div></main><Footer/></>}
function Contact(){const [sent,setSent]=useState(false);return <><Header/><main className="simple-page contact-page"><div className="eyebrow"><span/> WE'RE HERE TO HELP</div><h1>LET'S <em>TALK.</em></h1>{sent?<div className="empty"><Check/><h3>MESSAGE RECEIVED.</h3><p>This frontend demo has recorded your form submission locally for this session.</p><Link className="btn btn-lime" to="/shop">Back to shopping</Link></div>:<form className="checkout-form contact-form" onSubmit={e=>{e.preventDefault();setSent(true)}}><div className="form-grid"><label>Full name<input required placeholder="Your name"/></label><label>Email address<input required type="email" placeholder="you@example.com"/></label><label className="wide">Subject<input required placeholder="What can we help with?"/></label><label className="wide">Message<textarea required placeholder="Tell us what's on your mind..."/></label></div><button className="btn btn-lime">Send message <ArrowRight size={17}/></button></form>}</main><Footer/></>}


function ChatProductCard({p}){
 const s=useStore();
 const [size,setSize]=useState(p.sizes?.[0]||'One size');
 const [color,setColor]=useState(p.colors?.[0]||'Standard');
 const [added,setAdded]=useState(false);
 const inStock=Number(p.stock)>0;
 return <article className="gear-chat-product">
  <Link to={`/product/${p.id}`} className="gear-chat-product-image"><SafeImage src={p.colorImages?.[color]||p.image} alt={p.name}/></Link>
  <div className="gear-chat-product-copy"><span>{p.brand} · {p.category}</span><Link to={`/product/${p.id}`}><b>{p.name}</b></Link>
   <div className="gear-chat-product-price"><strong>{money(p.price)}</strong>{p.old>p.price&&<del>{money(p.old)}</del>}{p.rating!=null&&<small>★ {p.rating}</small>}</div>
   <small className={inStock?'gear-in-stock':'gear-out-stock'}>{inStock?`${p.stock} in stock`:'Out of stock'}</small>
   {!!p.sizes?.length&&<label>Size <select value={size} onChange={e=>setSize(e.target.value)}>{p.sizes.map(v=><option key={v}>{v}</option>)}</select></label>}
   {!!p.colors?.length&&<label>Colour <select value={color} onChange={e=>setColor(e.target.value)}>{p.colors.map(v=><option key={v}>{v}</option>)}</select></label>}
   <div className="gear-chat-product-actions"><Link to={`/product/${p.id}`}>View product</Link><button disabled={!inStock} onClick={()=>{s.add(p,1,size,color);setAdded(true)}}>{added?'Added ✓':'Add to cart'}</button></div>
  </div>
 </article>
}
function GearAssistant(){
 const s=useStore();
 const [open,setOpen]=useState(false),[draft,setDraft]=useState('');
 const [messages,setMessages]=useState([{role:'assistant',content:"Hey there! 👋 I'm Gear AI, your personal fitness and sports shopping assistant.\n\nI'm here to help you discover fitness products, sportswear and equipment, and explore workout, stamina and strength guidance. Tell me your fitness goal, and let's find the right gear for your journey! 💪"}]);
 const [context,setContext]=useState({goal:'',workout:'',level:'',budget:null,gender:'',size:'',color:''});
 const bottomRef=React.useRef(null);
 useEffect(()=>{bottomRef.current?.scrollIntoView({behavior:'smooth',block:'end'})},[messages,open]);
 const moneyINR=n=>`₹${Number(n||0).toLocaleString('en-IN')}`;
 const push=(content,productsList=null)=>setMessages(old=>[...old,{role:'assistant',content,products:productsList}]);
 const send=(text=draft)=>{
  const question=String(text||'').trim();if(!question)return;
  setDraft('');setMessages(old=>[...old,{role:'user',content:question}]);
  const q=question.toLowerCase().replace(/[’']/g,"'");
  let next={...context};
  const budgetMatch=q.match(/(?:under|below|less than|max(?:imum)?|budget(?: is)?|within)\s*₹?\s*([\d,]+)/i)||q.match(/₹\s*([\d,]+)/);
  if(budgetMatch)next.budget=Number(budgetMatch[1].replace(/,/g,''));
  const sizeMatch=q.match(/\b(xs|s|m|l|xl|xxl|\d{1,2})\b/i);if(sizeMatch&&/(size|shoe|shoes|wear|leggings|shirt|tee|shorts)/.test(q))next.size=sizeMatch[1].toUpperCase();
  if(/\b(women|woman|female|ladies|girls|leggings|sports bra)\b/.test(q))next.gender='Women';
  if(/\b(men|man|male|boys)\b/.test(q))next.gender='Men';
  const colorList=['black','white','blue','red','green','grey','gray','navy','pink','purple','olive','yellow'];
  const foundColor=colorList.find(c=>q.includes(c));if(foundColor)next.color=foundColor[0].toUpperCase()+foundColor.slice(1);
  if(/\b(lose weight|weight loss|fat loss|slim down)\b/.test(q))next.goal='weight loss';
  if(/\b(build muscle|muscle gain|gain muscle|bulk up)\b/.test(q))next.goal='muscle building';
  if(/\b(stamina|endurance)\b/.test(q))next.goal='stamina';
  if(/\b(strength|stronger)\b/.test(q))next.goal='strength';
  if(/\b(general fitness|stay fit|fitness)\b/.test(q)&&!next.goal)next.goal='general fitness';
  if(/\b(home|at home)\b/.test(q))next.workout='home';
  if(/\b(gym|gym workouts)\b/.test(q))next.workout='gym';
  if(/\b(walking|walk|running|run|cycling|outdoor)\b/.test(q))next.workout='outdoor';
  if(/\b(beginner|new to|starting out)\b/.test(q))next.level='beginner';
  if(/\b(intermediate|some experience)\b/.test(q))next.level='intermediate';
  if(/\b(advanced|experienced)\b/.test(q))next.level='advanced';
  setContext(next);
  const ownOrders=s.user?s.orders.filter(o=>!o.email||o.email===s.user.email):[];
  const greeting=/^(hi|hello|hey|hii|good morning|good evening|good afternoon|howdy)\b/.test(q);
  const thanks=/\b(thank you|thanks|thx)\b/.test(q);
  if(greeting){push("Hey! 😊 Welcome to FIT GEAR. What are you working towards today—weight loss, muscle building, better stamina, or finding the right sports gear?");return}
  if(thanks){push("You're very welcome! 💚 Want help choosing your next piece of gear or planning your next workout?");return}
  if(/\b(new chat|clear chat|reset conversation)\b/.test(q)){setContext({goal:'',workout:'',level:'',budget:null,gender:'',size:'',color:''});setMessages([{role:'assistant',content:'Fresh start! 👋 What fitness goal or sports gear can I help you with?'}]);return}
  if(/\b(cart|my bag|basket)\b/.test(q)){
   push(s.cart.length?`Your cart has ${s.cart.reduce((n,x)=>n+Number(x.qty||0),0)} item(s): ${s.cart.map(x=>`${x.qty} × ${x.name} (${moneyINR(x.price*x.qty)})`).join('; ')}. Subtotal: ${moneyINR(s.cart.reduce((n,x)=>n+x.price*x.qty,0))}.`:'Your cart is empty right now. I can help you find something to add.');return;
  }
  if(/\b(order|track|tracking|delivery|shipped|shipment)\b/.test(q)){
   push(!s.user?'Please sign in first so I can look up orders associated with your account.':ownOrders.length?`Your latest demo order is ${ownOrders[0].id}, placed ${ownOrders[0].date}. Current status: ${ownOrders[0].status||'Placed'}. Open My Orders for its full tracking timeline.`:'I can’t find an order for your account yet. Orders placed through this demo checkout will appear in My Orders.');return;
  }
  if(/\b(coupon|discount code|promo|offer)\b/.test(q)){push('The demo storefront has these sample coupon codes: FIT20 (20%), MOVE10 (10%) and GEAR15 (15%). These are demo checkout offers, not live promotions.');return}
  if(/\b(return|refund|exchange|replace)\b/.test(q)){push('This is a storefront demo and does not connect to a real returns service. I can’t promise a return window or approve a refund. For a real purchase, check the retailer’s official return policy.');return}
  if(/\b(payment|pay|upi|card|cash on delivery|cod)\b/.test(q)){push('Checkout is a demo flow and does not process real payments. Please don’t enter real card details, CVV or OTP.');return}
  // Fitness knowledge and guided goal discovery.
  if(/\b(lose weight|weight loss|fat loss|slim down|90\s*kg|my weight)\b/.test(q)){
   push("That's a worthwhile goal. 💪 Sustainable progress usually comes from consistent activity, manageable food habits, sleep and recovery—not one product. What kind of activity do you prefer: home workouts, gym workouts, walking/running, or sports?");return;
  }
  if(/\b(home workouts?|gym workouts?|walking|running|cycling|sports activities)\b/.test(q)&&next.goal){
   push(`Great—${next.workout==='home'?'home training':next.workout==='gym'?'gym sessions':'outdoor activity'} can be a good starting point. Are you a beginner, or do you already have workout experience?`);return;
  }
  if(/\b(beginner|new to exercise|no experience)\b/.test(q)&&next.goal){
   push('Thanks! For a beginner, start gradually and focus on comfortable technique and consistency. Would you like me to find useful gear from our catalogue? If yes, tell me your budget.');return;
  }
  if(/\b(benefits of (going to )?the gym|why (should i )?go to the gym)\b/.test(q)){push('Regular gym training can improve strength, cardiovascular health, mobility, bone health and confidence. It also gives you access to equipment and a structured environment. Start at a manageable level, learn technique and allow recovery between sessions.');return}
  if(/\b(cardio|strength training)\b/.test(q)){push('Cardio is rhythmic activity that challenges your heart and lungs—such as brisk walking, cycling or running. Strength training uses resistance, such as weights or bands, to build muscular strength. Both support overall fitness, and combining them is useful for many goals.');return}
  if(/\b(stamina|endurance)\b/.test(q)){push('To build stamina, begin with regular moderate activity such as brisk walking, cycling or swimming. Increase duration or intensity gradually, include recovery days and keep the pace comfortable enough to sustain. If you have a health condition or concerning symptoms, check with a healthcare professional before changing your routine.');return}
  if(/\b(creatine)\b/.test(q)){push('Creatine monohydrate is a well-studied supplement that may support repeated short, high-intensity efforts alongside training. It is optional, not a replacement for food, sleep or consistent exercise. If you have a health condition, take medication, are pregnant or are unsure whether it is suitable, ask a healthcare professional.');return}
  if(/\b(protein|whey)\b/.test(q)){push('Protein supports muscle repair and growth. You can get it from foods such as eggs, dairy, beans, lentils, soy, fish and meat. Protein powder is a convenience, not a requirement; needs vary with body size, activity and goals.');return}
  if(/\b(warm.?up|stretch)\b/.test(q)){push('Try 5–10 minutes of easy movement, followed by dynamic moves related to your session—such as arm circles, leg swings or bodyweight squats. Increase intensity gradually and stop if you feel sharp pain.');return}
  if(/\b(workout|training plan|gym routine|beginner exercise|build muscle|muscle gain|strength)\b/.test(q)){push('A beginner-friendly approach is 2–3 full-body sessions a week, with recovery between sessions. Include a leg movement, a push, a pull and a hip-hinge pattern; use manageable resistance and focus on controlled technique. Progress gradually rather than chasing heavy weights immediately.');return}
  // Catalogue matching: only real catalogue entries are ever shown.
  const synonyms=[
   {terms:['running shoe','running shoes','marathon shoe','jogging shoe','run shoes'],cats:['Running Shoes']},
   {terms:['training shoe','training shoes','gym shoe'],cats:['Training Shoes']},
   {terms:['dumbbell','dumbbells','resistance band','resistance bands','yoga mat','mat','home gym','fitness equipment','equipment'],cats:['Fitness Equipment']},
   {terms:['gym bag','duffel','holdall','backpack','bag'],cats:['Gym Bags']},
   {terms:['legging','leggings','sports bra','women gym','women workout','women sportswear','gym wear'],cats:['Gym Wear']},
   {terms:['men gym','men workout','men sportswear','sports t-shirt','sports tshirt','tee'],cats:['Sports T-Shirts']},
   {terms:['shorts'],cats:['Sports Shorts']},
   {terms:['cricket'],cats:['Cricket']},{terms:['football','soccer'],cats:['Football']},{terms:['basketball'],cats:['Basketball']},{terms:['badminton'],cats:['Badminton']},{terms:['tennis'],cats:['Tennis']},{terms:['cycling','cycle'],cats:['Cycling']},{terms:['swimming','swim'],cats:['Swimming']},{terms:['hiking','trekking','outdoor'],cats:['Outdoor & Adventure']}
  ];
  let cats=synonyms.find(x=>x.terms.some(t=>q.includes(t)))?.cats||[];
  const isProductAsk=/\b(show|find|suggest|recommend|looking for|need|want|buy|shop|browse|under|below|products?)\b/.test(q)||cats.length>0;
  if(isProductAsk){
   if(!cats.length){
    if(next.gender)cats=['Gym Wear','Sports T-Shirts','Sports Shorts'];
    else if(next.goal&&next.workout==='home')cats=['Fitness Equipment'];
    else if(next.goal&&next.workout==='gym')cats=['Fitness Equipment','Training Shoes','Gym Wear'];
    else if(next.goal&&next.workout==='outdoor')cats=['Running Shoes','Cycling','Accessories'];
    else cats=[];
   }
   let list=s.products.filter(p=>Number(p.stock)>0);
   if(cats.length)list=list.filter(p=>cats.includes(p.category));
   const specificProductTerms=['dumbbell','resistance band','yoga mat','leggings','sports bra','cricket bat','cricket ball','batting gloves','football boots','badminton racket','shuttlecock','tennis racket','swimming goggles','duffel','backpack'];
   const specificTerm=specificProductTerms.find(t=>q.includes(t));
   if(specificTerm)list=list.filter(p=>`${p.name} ${p.description}`.toLowerCase().includes(specificTerm));
   if(next.budget!=null)list=list.filter(p=>Number(p.price)<=next.budget);
   if(next.gender)list=list.filter(p=>['unisex',next.gender.toLowerCase()].includes(String(p.gender||'').toLowerCase()));
   if(next.size)list=list.filter(p=>!p.sizes?.length||p.sizes.some(z=>String(z).toLowerCase()===next.size.toLowerCase()));
   if(next.color)list=list.filter(p=>p.colors?.some(c=>String(c).toLowerCase()===next.color.toLowerCase())||p.colorImages&&Object.keys(p.colorImages).some(c=>c.toLowerCase()===next.color.toLowerCase()));
   const terms=q.split(/[^a-z0-9]+/).filter(w=>w.length>2&&!['show','find','suggest','recommend','under','below','with','from','best','some','please','need','want','products','product','gear','size','colour','color'].includes(w));
   if(!cats.length&&terms.length){const textMatch=list.filter(p=>terms.some(t=>`${p.name} ${p.category} ${p.brand} ${p.description}`.toLowerCase().includes(t)));if(textMatch.length)list=textMatch;}
   list.sort((a,b)=>(Number(b.rating||0)-Number(a.rating||0))||(Number(b.popularity||0)-Number(a.popularity||0)));
   const picks=list.slice(0,4);
   if(picks.length){push(`Here ${picks.length===1?'is a':'are'} ${picks.length===1?'match':'few matches'} from the actual FIT GEAR catalogue${next.budget!=null?` under ${moneyINR(next.budget)}`:''}. These are currently listed as in stock. You can choose a size/colour and add directly to your cart.`,picks);return}
   push('I couldn’t find an in-stock product matching all those details in the current catalogue. Try widening the budget or removing one filter.');return;
  }
  if(/\b(hello|who are you|what can you do|help|gear ai)\b/.test(q)){push('I’m Gear AI, your FIT GEAR fitness and sports shopping assistant. I can share general fitness guidance, search our real catalogue, filter by budget/size/colour, and help with your cart and demo orders. What goal are you working towards?');return}
  const outOfScope="That's an interesting question! 😊\n\nI'm Gear AI, your personal fitness and sports shopping assistant at FIT GEAR. I specialise in gym and fitness guidance, sports shoes and accessories, men's and women's sportswear, workout and stamina improvement, and product recommendations based on your budget and preferences.\n\nYour question seems a little outside my area of expertise. Let's get back to fitness and sports! What would you like help with today?";
  push(outOfScope);
 };
 const promptGroups=[['FITNESS','How can I lose weight?','How can I improve stamina?','How can I build muscle?','Suggest a beginner workout.'],['EQUIPMENT','What equipment do beginners need?','Suggest dumbbells for home workouts.','Suggest a yoga mat.'],['SPORTS','Show running shoes','Suggest cricket equipment','Recommend badminton equipment'],['CLOTHING','Suggest men’s gym outfits','Suggest women’s gym wear','Show black leggings in size M'],['SHOPPING','Show products under ₹2,000','Show my cart']];
 return <div className="gear-ai-widget">
  {open&&<section className="gear-ai-panel" aria-label="Gear AI assistant">
   <header className="gear-ai-head"><div className="gear-ai-avatar"><Bot size={20}/></div><div><strong>GEAR AI</strong><small>YOUR PERSONAL FITNESS & SHOPPING ASSISTANT</small></div><button className="gear-ai-new" onClick={()=>{setContext({goal:'',workout:'',level:'',budget:null,gender:'',size:'',color:''});setMessages([{role:'assistant',content:'Hey there! 👋 I’m Gear AI. What fitness goal or gear can I help you with today?'}])}}>New chat</button><button onClick={()=>setOpen(false)} aria-label="Close chat"><X size={18}/></button></header>
   <div className="gear-ai-messages">{messages.map((m,i)=><div key={i} className={`gear-ai-message ${m.role}`}><div>{m.content}</div>{m.products?.length>0&&<div className="gear-chat-products">{m.products.map(p=><ChatProductCard key={p.id} p={p}/>)}</div>}</div>)}<div ref={bottomRef}/></div>
   <div className="gear-ai-prompt-groups">{promptGroups.map(([title,...items])=><div key={title}><b>{title}</b><div>{items.map(item=><button key={item} onClick={()=>send(item)}>{item}</button>)}</div></div>)}</div>
   <form className="gear-ai-input" onSubmit={e=>{e.preventDefault();send()}}><input value={draft} onChange={e=>setDraft(e.target.value)} placeholder="Tell me your goal or ask about gear…" aria-label="Message Gear AI"/><button disabled={!draft.trim()} aria-label="Send message"><Send size={17}/></button></form>
   <small className="gear-ai-note">Offline assistant demo · Answers use built-in guidance and live FIT GEAR catalogue data · No API</small>
  </section>}
  <button className="gear-ai-launch" onClick={()=>setOpen(v=>!v)} aria-label={open?'Close Gear AI':'Open Gear AI'}>{open?<X size={22}/>:<><MessageCircle size={21}/><span>GEAR AI</span></>}</button>
 </div>
}
function App(){return <Provider><Routes><Route path="/" element={<Landing/>}/><Route path="/shop" element={<Shop/>}/><Route path="/categories" element={<Categories/>}/><Route path="/contact" element={<Contact/>}/><Route path="/product/:id" element={<Product/>}/><Route path="/cart" element={<Cart/>}/><Route path="/checkout" element={<Checkout/>}/><Route path="/login" element={<Auth/>}/><Route path="/register" element={<Auth/>}/><Route path="/admin-login" element={<Navigate to="/login" replace/>}/><Route path="/admin" element={<Admin/>}/><Route path="/profile" element={<Profile/>}/><Route path="/orders" element={<Orders/>}/><Route path="/wishlist" element={<Wishlist/>}/><Route path="*" element={<Landing/>}/></Routes></Provider>}
export default App;