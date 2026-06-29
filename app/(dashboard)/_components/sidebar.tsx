import Link from "next/link";
import { SidebarRoutes } from "./sidebar-routes";

export const Sidebar = () => {
  return (
    <aside className="w-64 flex-shrink-0 border-r border-slate-200 bg-white p-6 flex flex-col h-full">
      <div className="flex items-center gap-3 mb-10">
        <div className="h-10 w-10 rounded-xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-200">
          <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
        </div>
        <span className="text-xl font-bold tracking-tight text-slate-800">LEARNHUB</span>
      </div>
      
      <div className="flex-1">
        <SidebarRoutes />
      </div>

      <div className="mt-auto">
        <div className="p-4 bg-slate-900 rounded-2xl text-white">
          <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-2">Instructor Pro</p>
          <p className="text-sm mb-4 leading-relaxed">Upgrade to create and sell your own courses.</p>
          <Link href="/instructor/courses" className="block text-center w-full py-2 bg-indigo-500 hover:bg-indigo-400 text-sm font-semibold rounded-lg transition-colors">Upgrade Now</Link>
        </div>
      </div>
    </aside>
  )
}
