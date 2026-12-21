import { useState } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
const groups = [
 {title:'Technology interests',items:['Artificial Intelligence','Software Development','Data Science','Cybersecurity','Cloud Computing','Web Development']},
 {title:'How do you like to work?',items:['Building products','Solving problems','Research & experiments','Designing experiences','Working with people','Analyzing information']},
 {title:'Your goals',items:['Find an internship','Earn a scholarship','Build technical skills','Join a research project','Prepare for a career','Explore competitions']}
]
export default function Assessment(){
 const [selected,setSelected]=useState<string[]>(['Artificial Intelligence','Solving problems','Build technical skills'])
 const nav=useNavigate()
 const toggle=(v:string)=>setSelected(s=>s.includes(v)?s.filter(x=>x!==v):[...s,v])
 return <div className="page-wrap"><p className="eyebrow">Personalization</p><h1 className="mt-2 text-3xl font-extrabold">Discover what drives you</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Choose the topics, working styles and goals that interest you. EduPath can use these preferences to personalize your opportunity feed.</p><div className="mt-7 space-y-5">{groups.map((g,i)=><section className="card p-6" key={g.title}><div className="flex items-center gap-3"><span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-50 text-sm font-extrabold text-indigo-600">0{i+1}</span><div><h2 className="font-extrabold">{g.title}</h2><p className="text-xs text-slate-400">Select all that apply</p></div></div><div className="mt-5 flex flex-wrap gap-2">{g.items.map(v=><button key={v} onClick={()=>toggle(v)} className={`rounded-xl border px-4 py-3 text-xs font-bold transition ${selected.includes(v)?'border-indigo-200 bg-indigo-50 text-indigo-700':'border-slate-200 bg-white text-slate-500 hover:border-indigo-200'}`}>{selected.includes(v)&&<Check size={13} className="mr-1 inline"/>}{v}</button>)}</div></section>)}</div><div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-center"><p className="text-xs text-slate-400">{selected.length} preferences selected</p><button onClick={()=>nav('/dashboard')} disabled={!selected.length} className="btn-primary disabled:opacity-40">Save my interests <ArrowRight size={16}/></button></div></div>
}