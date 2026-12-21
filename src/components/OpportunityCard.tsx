import { ArrowUpRight, Bookmark, MapPin, CalendarDays, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Opportunity } from '../data/mock'
export default function OpportunityCard({item, saved=false, onSave}:{item:Opportunity,saved?:boolean,onSave?:()=>void}) {
 return <article className="card group p-5 transition hover:-translate-y-1 hover:shadow-soft">
  <div className="flex items-start justify-between"><div className={`grid h-11 w-11 place-items-center rounded-xl text-sm font-extrabold ${item.color}`}>{item.logo}</div><button onClick={onSave} className={`rounded-lg p-2 ${saved?'bg-indigo-50 text-indigo-600':'text-slate-300 hover:bg-slate-50 hover:text-indigo-600'}`} aria-label="Save opportunity"><Bookmark size={17} fill={saved?'currentColor':'none'}/></button></div>
  <div className="mt-4 flex items-center gap-2"><span className="pill">{item.category}</span><span className="text-[11px] text-slate-400">{item.type}</span></div>
  <h3 className="mt-3 min-h-[48px] text-[16px] font-extrabold leading-6 text-slate-800">{item.title}</h3>
  <p className="mt-1 text-xs font-semibold text-slate-500">{item.org}</p>
  <div className="mt-4 flex flex-wrap gap-3 text-[11px] text-slate-400"><span className="flex items-center gap-1"><MapPin size={13}/>{item.location}</span><span className="flex items-center gap-1"><CalendarDays size={13}/>{item.deadline}</span></div>
  <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4"><div><p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-400"><Sparkles size={12} className="text-indigo-500"/> Match score</p><p className="mt-1 text-xl font-extrabold text-indigo-600">{item.match}%</p></div><Link to={`/opportunities/${item.id}`} className="flex items-center gap-1 text-xs font-bold text-indigo-600 group-hover:gap-2">View details <ArrowUpRight size={15}/></Link></div>
 </article>
}