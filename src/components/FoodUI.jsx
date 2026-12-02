import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Plus, Search, Star } from 'lucide-react'
import { photo } from '../photo'

export function DishCard({ dish, add }) {
  const [added, setAdded] = useState(false)
  return <article className="dish-card"><Link to={dish.veg ? '/veg' : '/nonveg'} className="dish-image"><img src={photo(dish.image, 650)} alt={dish.name} loading="lazy" />{dish.badge && <span className="dish-badge">{dish.badge}</span>}</Link><div className="dish-body"><div className="dish-meta"><span className={`diet-marker ${dish.veg ? 'vegetarian' : 'nonvegetarian'}`} aria-label={dish.veg ? 'Vegetarian' : 'Non vegetarian'}><span /></span><span className="rating"><Star size={12} fill="currentColor" /> {dish.rating} <span>({dish.reviews})</span></span></div><h3>{dish.name}</h3><p>{dish.description}</p><div className="dish-bottom"><strong>Rs. {dish.price}<small> / serving</small></strong><button className={`add-button ${added ? 'added' : ''}`} aria-label={`Add ${dish.name} to bag`} onClick={() => { add(dish.id); setAdded(true) }}>{added ? <Check size={17} /> : <Plus size={17} />}</button></div></div></article>
}

export function SearchBox({ value, onChange, onSubmit }) {
  return <form className="food-search" role="search" onSubmit={event => { event.preventDefault(); onSubmit?.() }}><Search size={19} /><input type="search" aria-label="Search dishes" placeholder="What are you craving today?" value={value} onChange={event => onChange(event.target.value)} /><button className="btn btn-brand" type="submit">Find food <ArrowRight size={16} /></button></form>
}