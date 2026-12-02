import { useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useNavigate } from 'react-router-dom'
import { ArrowRight, ChefHat, Check, Leaf, MapPin, Menu, Minus, Plus, ShoppingBag, Truck, X } from 'lucide-react'
import Home from './components/Home'
import { Food, Veg, NonVeg } from './components/Food'
import { dishes } from './data/dishes'
import { Signup, Login } from './components/AuthFlow'
import { photo } from './photo'
import './foodcourt.css'

function FoodCourt() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const [cart, setCart] = useState({})
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const count = Object.values(cart).reduce((total, quantity) => total + quantity, 0)
  const total = dishes.reduce((sum, dish) => sum + dish.price * (cart[dish.id] || 0), 0)
  const add = (id, change = 1) => setCart(current => ({ ...current, [id]: Math.max(0, (current[id] || 0) + change) }))

  return <>
    <div className="announcement"><span>Freshly made. Happily delivered.</span><span>Good food is always a good idea <Leaf size={13} /></span></div>
    <header className="site-header"><nav className="navbar page-container" aria-label="Main navigation">
      <Link className="brand" to="/" aria-label="FoodCourt home"><span className="brand-icon"><ChefHat size={27} /></span>Food<span>Court<span className="brand-dot">.</span></span></Link>
      <div className="delivery-location"><MapPin size={19} /><div><small>Delivering happiness to</small><span>Hyderabad, India</span></div></div>
      <button className="icon-button mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}><Menu /></button>
      <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>{[['/', 'Home'], ['/food', 'Food'], ['/veg', 'Veg'], ['/nonveg', 'NonVeg']].map(([to, label]) => <NavLink key={to} to={to} end onClick={() => setMenuOpen(false)}>{label}</NavLink>)}</div>
      <div className="account-links"><NavLink to="/login" className="login-link">Login</NavLink><NavLink to="/signup" className="btn btn-brand signup-link">Sign up <ArrowRight size={15} /></NavLink><button className="icon-button bag-button" title="Open your bag" aria-label={`Open bag, ${count} items`} onClick={() => setCartOpen(true)}><ShoppingBag size={21} /><span>{count}</span></button></div>
    </nav></header>
    <main><Routes>
      <Route path="/" element={<Home add={add} />} />
      <Route path="/food" element={<Food add={add} query={query} setQuery={setQuery} />} />
      <Route path="/veg" element={<Veg add={add} />} />
      <Route path="/nonveg" element={<NonVeg add={add} />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<section className="page-container inner-page"><h1>Page not found</h1><Link to="/" className="btn btn-brand">Back to Home</Link></section>} />
    </Routes></main>
    <section className="benefits"><div className="page-container benefits-inner"><div><Truck /><span><strong>Fresh to your doorstep</strong><small>Good food, without the wait.</small></span></div><div><Leaf /><span><strong>Only the good stuff</strong><small>Fresh ingredients. Real flavors.</small></span></div><div><ChefHat /><span><strong>Made with a little love</strong><small>From our favorite kitchens to you.</small></span></div></div></section>
    <footer className="page-container"><Link className="footer-brand" to="/">FoodCourt.</Link><span>A little joy in every bite.</span><small>&copy; {new Date().getFullYear()} FoodCourt</small></footer>
    {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}><section className="cart-drawer" role="dialog" aria-modal="true" aria-label="Your food bag" onClick={event => event.stopPropagation()}><div className="section-heading"><h2>Your bag <span className="muted">({count})</span></h2><button className="icon-button" aria-label="Close bag" onClick={() => setCartOpen(false)}><X /></button></div>{count === 0 ? <div className="empty-bag"><ShoppingBag size={48} /><h3>Something delicious is missing.</h3><p>Your bag is waiting for its first bite.</p><button className="btn btn-brand" onClick={() => { setCartOpen(false); navigate('/food') }}>Explore food <ArrowRight size={16} /></button></div> : <><div className="cart-items">{dishes.filter(dish => cart[dish.id] > 0).map(dish => <div className="cart-item" key={dish.id}><img src={photo(dish.image, 160)} alt={dish.name} /><div><strong>{dish.name}</strong><p>Rs. {dish.price}</p><div className="quantity"><button aria-label={`Remove one ${dish.name}`} onClick={() => add(dish.id, -1)}><Minus size={14} /></button><span>{cart[dish.id]}</span><button aria-label={`Add one ${dish.name}`} onClick={() => add(dish.id)}><Plus size={14} /></button></div></div></div>)}</div><div className="cart-total"><span>Subtotal</span><strong>Rs. {total}</strong></div><p className="demo-note"><Check size={16} /> This is a demo bag. No payment is collected.</p></>}</section></div>}
  </>
}

export default function App() { return <BrowserRouter><FoodCourt /></BrowserRouter> }