import { Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
export default function Logo({light=false}:{light?:boolean}) {
 return <Link to="/" className="flex items-center gap-2.5">
  <span className="grid h-9 w-9 place-items-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200"><Compass size={20}/></span>
  <span className={`font-display text-xl font-extrabold tracking-tight ${light?'text-white':'text-slate-800'}`}>Edu<span className="text-indigo-500">Path</span></span>
 </Link>
}