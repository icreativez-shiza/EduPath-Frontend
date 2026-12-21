import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { opportunities } from '../data/mock'
import OpportunityCard from '../components/OpportunityCard'
export default function Opportunities(){
 const [query,setQuery]=useState('');const [category,setCategory]=useState('All');const [saved,setSaved]=useState<string[]>([])
 const categories=['All','Internships','Scholarships','Courses','Competitions']
 const filtered=useMemo(()=>opportunities.filter(o=>(category==='All'||o.category===category)&&`${o.title} ${o.org} ${o.skills.join(' ')}`.toLowerCase().includes(query.toLowerCase())),[query,category])
 return <div className="page-wrap"><p className="eyebrow">Discover your next step</p><div className="mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-end"><div><h1 className="text-3xl font-extrabold">Explore opportunities</h1><p className="mt-2 text-sm text-slate-500">Find verified opportunities that fit your profile and ambitions.</p></div><span className="pill">{filtered.length} opportunities found</span></div>
  <div className="card mt-7 p-4"><div className="flex flex-col gap-3 md:flex-row"><div className="relative flex-1"><Search className="absolute left-3 top-3 text-slate-400" size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} className="input pl-10" placeholder="Search by title, organization or skill..."/></div><button className="btn-soft"><SlidersHorizontal size={16}/> Filters</button></div><div className="mt-4 flex flex-wrap gap-2">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={`rounded-full px-4 py-2 text-xs font-bold ${category===c?'bg-indigo-600 text-white':'bg-slate-50 text-slate-500 hover:bg-indigo-50 hover:text-indigo-600'}`}>{c}</button>)}</div></div>
  <div className="mt-6 grid gap-5 md:grid-cols-2 xl:grid-cols-3">{filtered.map(o=><OpportunityCard key={o.id} item={o} saved={saved.includes(o.id)} onSave={()=>setSaved(v=>v.includes(o.id)?v.filter(x=>x!==o.id):[...v,o.id])}/>)}</div>
  {filtered.length===0&&<div className="card mt-6 p-12 text-center"><Search className="mx-auto text-slate-300"/><h3 className="mt-3 font-extrabold">No opportunities found</h3><p className="mt-1 text-sm text-slate-400">Try another search or category.</p><button onClick={()=>{setQuery('');setCategory('All')}} className="btn-soft mt-4">Clear filters <X size={14}/></button></div>}
 </div>
}