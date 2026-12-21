import { Routes, Route, Navigate } from 'react-router-dom'
import { AppLayout } from './components/Layout'
import Landing from './pages/Landing'
import Auth from './pages/Auth'
import Dashboard from './pages/Dashboard'
import Opportunities from './pages/Opportunities'
import OpportunityDetail from './pages/OpportunityDetail'
import Profile from './pages/Profile'
import Skills from './pages/Skills'
import Tracker from './pages/Tracker'
import Assessment from './pages/Assessment'
import Careers from './pages/Careers'
function Inside({children}:{children:React.ReactNode}){return <AppLayout>{children}</AppLayout>}
export default function App(){
 return <Routes>
  <Route path="/" element={<Landing/>}/>
  <Route path="/login" element={<Auth mode="login"/>}/>
  <Route path="/register" element={<Auth mode="register"/>}/>
  <Route path="/dashboard" element={<Inside><Dashboard/></Inside>}/>
  <Route path="/opportunities" element={<Inside><Opportunities/></Inside>}/>
  <Route path="/opportunities/:id" element={<Inside><OpportunityDetail/></Inside>}/>
  <Route path="/profile" element={<Inside><Profile/></Inside>}/>
  <Route path="/skills" element={<Inside><Skills/></Inside>}/>
  <Route path="/tracker" element={<Inside><Tracker/></Inside>}/>
  <Route path="/assessment" element={<Inside><Assessment/></Inside>}/>
  <Route path="/careers" element={<Inside><Careers/></Inside>}/>
  <Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>
}