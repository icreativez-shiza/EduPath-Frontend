import { ReactNode } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { LayoutDashboard, Compass, Bookmark, UserRound, GraduationCap, Bell, BrainCircuit, Route, Search, Menu, X, LogOut, Sparkles, BriefcaseBusiness } from 'lucide-react'
import Logo from './Logo'
import { useState } from 'react'

const links = [
 ['Dashboard','/dashboard',LayoutDashboard],['Explore opportunities','/opportunities',Compass],['Career explorer','/careers',Route],['Interest assessment','/assessment',BrainCircuit],['My applications','/tracker',Bookmark],['Skill gap analysis','/skills',GraduationCap],['My profile','/profile',UserRound],
] as const
export function AppLayout({children}:{children:ReactNode}) {
 const [open,setOpen]=useState(false)
 const loc=useLocation()
 return <div className="min-h-screen bg-[#f6f8fc]">
  <aside className={`fixed inset-y-0 left-0 z-40 flex w-[252px] flex-col border-r border-slate-100 bg-white px-5 py-6 transition-transform lg:translate-x-0 ${open?'translate-x-0':'-translate-x-full'}`}>
   <div className="mb-9 flex items-center justify-between"><Logo/><button className="lg:hidden" onClick={()=>setOpen(false)}><X size={19}/></button></div>
   <p className="mb-3 px-3 text-[10px] font-extrabold uppercase tracking-[.16em] text-slate-400">Workspace</p>
   <nav className="space-y-1">{links.map(([label,to,Icon])=><NavLink key={to} to={to} onClick={()=>setOpen(false)} className={({isActive})=>`sidebar-link ${isActive?'active':''}`}><Icon size={17}/>{label}</NavLink>)}</nav>
   <div className="mt-8 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-600 p-4 text-white">
    <span className="mb-3 inline-flex rounded-lg bg-white/15 p-2"><Sparkles size={17}/></span>
    <p className="font-display text-sm font-bold">Your next step starts here</p>
    <p className="mt-1 text-xs leading-5 text-indigo-100">Complete your profile to get more relevant opportunities.</p>
    <Link to="/profile" className="mt-3 inline-flex rounded-lg bg-white px-3 py-2 text-xs font-bold text-indigo-700">Complete profile</Link>
   </div>
   <div className="mt-auto flex items-center gap-3 border-t border-slate-100 pt-5">
    <div className="grid h-9 w-9 place-items-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">AK</div>
    <div className="min-w-0 flex-1"><p className="truncate text-xs font-bold text-slate-800">Ayesha Khan</p><p className="text-[10px] text-slate-400">Student account</p></div>
    <Link to="/login" title="Sign out"><LogOut size={16} className="text-slate-400"/></Link>
   </div>
  </aside>
  {open&&<div onClick={()=>setOpen(false)} className="fixed inset-0 z-30 bg-slate-900/30 lg:hidden"/>}
  <main className="min-h-screen lg:ml-[252px]">
   <header className="sticky top-0 z-20 flex h-[72px] items-center justify-between border-b border-slate-100 bg-white/90 px-5 backdrop-blur md:px-9">
    <div className="flex items-center gap-3"><button className="text-slate-500 lg:hidden" onClick={()=>setOpen(true)}><Menu/></button><div className="hidden items-center gap-2 text-xs text-slate-400 sm:flex">Workspace <span>/</span><span className="font-semibold text-slate-700">{links.find(l=>loc.pathname===l[1])?.[0] || 'Overview'}</span></div><span className="font-bold lg:hidden">EduPath</span></div>
    <div className="flex items-center gap-4"><button className="relative text-slate-400"><Bell size={19}/><i className="absolute right-0 top-0 h-1.5 w-1.5 rounded-full bg-rose-500"/></button><div className="hidden h-8 w-px bg-slate-100 sm:block"/><div className="flex items-center gap-2"><div className="grid h-8 w-8 place-items-center rounded-full bg-indigo-100 text-[11px] font-bold text-indigo-700">AK</div><span className="hidden text-xs font-bold text-slate-700 sm:block">Ayesha Khan</span></div></div>
   </header>
   {children}
  </main>
 </div>
}
