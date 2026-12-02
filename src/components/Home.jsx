import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ChevronRight, Clock3, Leaf, Star, Tag } from 'lucide-react'
import { DishCard, SearchBox } from './FoodUI'
import { dishes } from '../data/dishes'
import { photo } from '../photo'

const slides = [
  { eyebrow: 'FRESH FLAVORS. HAPPY MOMENTS.', title: <>Fresh food.<br />Every craving.</>, description: 'From comfort classics to something new,\nfind your kind of delicious.', image: 'photo-1512621776951-a57141f2eefd', alt: 'Colorful fresh vegetable bowls', label: 'Fresh & wholesome', type: '/veg' },
  { eyebrow: 'A LITTLE SPICE. A LOT OF SOUL.', title: <>Big flavors.<br />Better days.</>, description: 'Discover rich curries, hearty favorites,\nand meals worth slowing down for.', image: 'photo-1546833999-b9f581a1996d', alt: 'A freshly prepared Indian meal', label: 'Made with love', type: '/nonveg' },
  { eyebrow: 'YOUR FAVORITES, FRESHLY MADE.', title: <>Good food.<br />Great company.</>, description: 'Make room for a delicious little break.\nYour next favorite is right here.', image: 'photo-1513104890138-7c749659a591', alt: 'Freshly baked pizza', label: "Everyone's favorite", type: '/food' },
  { eyebrow: 'SLOW-COOKED. SOUL-SATISFYING.', title: <>Biryani made<br />for sharing.</>, description: 'Fragrant rice, warming spices, and a meal\nthat brings everyone to the table.', image: 'photo-1563379091339-03246963d96c', alt: 'A plate of fragrant biryani', label: 'A Hyderabad favorite', type: '/nonveg' },
  { eyebrow: 'CRUNCH INTO SOMETHING GOOD.', title: <>A little crunch.<br />A lot of joy.</>, description: 'Golden, crispy comfort for the days\nthat call for something extra satisfying.', image: 'photo-1568901346375-23c9450c58cd', alt: 'A freshly made burger', label: 'Made to satisfy', type: '/nonveg' },
  { eyebrow: 'A CLASSIC, MADE FRESH.', title: <>Dosa days<br />are the best days.</>, description: 'Crisp, golden, and served with all\nthe chutneys your heart wants.', image: 'photo-1668236543090-82eba5ee5976', alt: 'Golden masala dosa with chutneys', label: 'South Indian comfort', type: '/veg' },
  { eyebrow: 'SAVE A LITTLE ROOM.', title: <>Life is short.<br />Have the cake.</>, description: 'A rich, chocolatey little celebration\nfor absolutely no reason at all.', image: 'photo-1578985545062-69928b1d9587', alt: 'A chocolate celebration cake', label: 'Something sweet', type: '/food' },
  { eyebrow: 'GOOD FOOD. FEEL-GOOD DAYS.', title: <>Fresh, colorful,<br />and full of life.</>, description: 'Bright ingredients and feel-good flavors\nmake every bite a little better.', image: 'photo-1547592180-85f173990554', alt: 'A vibrant, freshly prepared meal', label: 'Fresh from our kitchen', type: '/veg' },
  { eyebrow: 'GATHER AROUND THE TABLE.', title: <>Make dinner<br />a little special.</>, description: 'Comforting favorites, prepared with care\nand ready when you are.', image: 'photo-1603894584373-5ac82b2ae398', alt: 'A hearty chicken curry', label: 'Made with a little love', type: '/nonveg' },
]
const categories = [
  { name: 'Biryani', image: 'photo-1563379091339-03246963d96c' },
  { name: 'Pizza', image: 'photo-1513104890138-7c749659a591' },
  { name: 'Burgers', image: 'photo-1568901346375-23c9450c58cd' },
  { name: 'Healthy bowls', image: 'photo-1512621776951-a57141f2eefd' },
  { name: 'South Indian', image: 'photo-1668236543090-82eba5ee5976' },
  { name: 'Desserts', image: 'photo-1578985545062-69928b1d9587' },
]

export default function Home({ add }) {
  const [slide, setSlide] = useState(0)
  const [paused, setPaused] = useState(false)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('All')
  const [copied, setCopied] = useState(false)
  const navigate = useNavigate()
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = setInterval(() => setSlide(current => (current + 1) % slides.length), 6500)
    return () => clearInterval(timer)
  }, [paused])
  const current = slides[slide]
  return <div className="home-page page-container">
    <div className="home-topline"><span><span className="live-dot" /> A good day starts with good food</span><span>Freshly prepared, just for you <Leaf size={14} /></span></div>
    <section className="row g-3 hero-row" aria-label="Food highlights and offers">
      <div className="col-lg-9"><div className="hero-carousel" aria-roledescription="carousel" aria-label="Featured food" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)}>
        <img key={current.image} className="hero-photo" src={photo(current.image, 1600)} alt={current.alt} />
        <div className="hero-wash" /><div className="hero-content"><span className="eyebrow"><span /> {current.eyebrow}</span><h1>{current.title}</h1><p>{current.description}</p><Link className="btn btn-brand hero-cta" to={current.type}>Explore the menu <ArrowRight size={17} /></Link><div className="hero-proof"><span className="proof-stars">{[1, 2, 3, 4, 5].map(star => <Star key={star} size={13} fill="currentColor" />)}</span><strong>4.8</strong><span>Loved by 2,000+ food lovers</span></div></div>
        <span className="fresh-label"><Leaf size={17} />{current.label}</span>
        <div className="carousel-bottom"><div className="slide-dots">{slides.map((item, index) => <button key={item.eyebrow} aria-label={`Show slide ${index + 1}`} aria-pressed={slide === index} className={slide === index ? 'active' : ''} onClick={() => setSlide(index)} />)}</div><div className="carousel-arrows"><button className="icon-button" aria-label="Previous slide" onClick={() => setSlide((slide + slides.length - 1) % slides.length)}><ArrowLeft size={17} /></button><button className="icon-button" aria-label="Next slide" onClick={() => setSlide((slide + 1) % slides.length)}><ArrowRight size={17} /></button></div></div>
      </div></div>
      <aside className="col-lg-3 offers-column"><div className="first-order-offer"><div className="offer-top"><span><Tag size={13} /> A LITTLE TREAT FOR YOU</span><span className="ad-label">OFFER</span></div><h2>First bite.<br />Big delight.</h2><p>Your first order just got better.</p><div className="discount">25<span>%<small>OFF</small></span></div><button className="coupon" onClick={async () => { try { await navigator.clipboard.writeText('FIRSTBITE'); setCopied(true) } catch { setCopied(false) } }}>{copied ? 'Copied FIRSTBITE!' : <>Use code <strong>FIRSTBITE</strong><ArrowRight size={14} /></>}</button><small className="offer-terms">On your first order above Rs. 299. Max Rs. 150.</small></div><Link className="lunch-offer" to="/food?category=Biryani"><img src={photo('photo-1563379091339-03246963d96c', 450)} alt="Fragrant biryani lunch" /><div><span>THE LUNCH EDIT</span><h3>A break<br />worth taking.</h3><span className="lunch-link">Find your lunch <ArrowRight size={14} /></span></div></Link></aside>
    </section>
    <div className="search-strip"><div><h2>What sounds good?</h2><p>Follow your cravings. We'll handle the rest.</p></div><SearchBox value={query} onChange={setQuery} onSubmit={() => navigate(`/food?q=${encodeURIComponent(query)}`)} /></div>
    <section className="category-section"><div className="section-heading"><div><span className="eyebrow">A LITTLE OF EVERYTHING</span><h2>What's on your mind?</h2></div><Link className="text-link" to="/food">Explore all <ArrowRight size={16} /></Link></div><div className="category-grid">{categories.map(category => <Link className="category" key={category.name} to={`/food?category=${encodeURIComponent(category.name)}`}><span className="category-image"><img src={photo(category.image, 320)} alt={category.name} loading="lazy" /></span><span>{category.name}</span><ChevronRight size={14} /></Link>)}</div></section>
    <section className="popular-section"><div className="section-heading"><div><span className="eyebrow">TRIED, TASTED & LOVED</span><h2>The crowd favorites<span className="heading-dot">.</span></h2><p>Some dishes just have a way of making your day.</p></div><div className="food-filters" aria-label="Filter popular dishes">{['All', 'Veg', 'NonVeg'].map(item => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item === 'Veg' && <Leaf size={13} />}{item}</button>)}</div></div><div className="row g-4">{dishes.filter(dish => filter === 'All' || (filter === 'Veg' ? dish.veg : !dish.veg)).slice(0, 4).map(dish => <div key={dish.id} className="col-sm-6 col-xl-3"><DishCard dish={dish} add={add} /></div>)}</div><div className="view-menu"><Link to="/food" className="text-link">There's more on the menu <ArrowRight size={16} /></Link></div></section>
    <div className="weekend-band"><div className="weekend-icon"><Clock3 size={28} /></div><div><span className="eyebrow">MAKE TIME FOR DELICIOUS</span><h2>Your next great meal is just a craving away.</h2></div><Link to="/food" className="btn btn-brand">Find your favorite <ArrowRight size={17} /></Link></div>
  </div>
}