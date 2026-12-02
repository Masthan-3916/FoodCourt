import { useSearchParams } from 'react-router-dom'
import { Leaf, Search, Utensils } from 'lucide-react'
import { DishCard, SearchBox } from './FoodUI'
import { dishes } from '../data/dishes'

function FoodListing({ add, type, query = '', setQuery }) {
  const [params, setParams] = useSearchParams()
  const search = params.get('q') ?? query
  const category = params.get('category') || 'All'
  const categories = ['All', ...new Set(dishes.filter(dish => !type || (type === 'Veg' ? dish.veg : !dish.veg)).map(dish => dish.category))]
  const update = (key, value) => { const next = new URLSearchParams(params); if (value && value !== 'All') next.set(key, value); else next.delete(key); setParams(next, { replace: true }) }
  const visible = dishes.filter(dish => (!type || (type === 'Veg' ? dish.veg : !dish.veg)) && (category === 'All' || dish.category === category) && `${dish.name} ${dish.description} ${dish.category}`.toLowerCase().includes(search.toLowerCase()))
  return <section className="page-container inner-page"><div className="page-intro"><span className="eyebrow">{type === 'Veg' ? <Leaf size={15} /> : <Utensils size={15} />} FRESH FROM OUR KITCHENS</span><h1>Welcome to {type || 'Food'}<span className="heading-dot">.</span></h1><p>{type === 'Veg' ? 'Plant-powered favorites, full of flavor.' : type === 'NonVeg' ? 'Hearty, flavorful favorites for every craving.' : 'Find a little happiness, one delicious dish at a time.'}</p></div><SearchBox value={search} onChange={value => { setQuery?.(value); update('q', value) }} /><div className="listing-toolbar"><div className="food-filters">{categories.map(item => <button key={item} className={category === item ? 'active' : ''} onClick={() => update('category', item)}>{item}</button>)}</div><small>{visible.length} dishes</small></div><div className="row g-4">{visible.map(dish => <div className="col-sm-6 col-xl-3" key={dish.id}><DishCard dish={dish} add={add} /></div>)}</div>{!visible.length && <div className="empty-results"><Search size={36} /><h2>No dishes found</h2><p>Try a different craving or explore all dishes.</p><button className="btn btn-brand" onClick={() => { setQuery?.(''); setParams({}) }}>Clear filters</button></div>}</section>
}

export function Food(props) { return <FoodListing {...props} /> }
export function Veg(props) { return <FoodListing {...props} type="Veg" /> }
export function NonVeg(props) { return <FoodListing {...props} type="NonVeg" /> }