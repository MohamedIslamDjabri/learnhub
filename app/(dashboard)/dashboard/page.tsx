export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8 h-full">
      {/* Welcome & Stats */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 mb-1">Learn smarter. Teach better. Grow faster.</h1>
          <p className="text-slate-500">Welcome back, Alex! You have 3 lessons to complete today.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white border border-slate-200 px-4 py-2 rounded-xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-600 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Daily Streak</p>
              <p className="text-lg font-bold text-slate-800">14 Days</p>
            </div>
          </div>
          <div className="bg-white border border-slate-200 px-4 py-2 rounded-xl flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
            </div>
            <div>
              <p className="text-xs text-slate-400 font-medium uppercase tracking-wider">Hours Spent</p>
              <p className="text-lg font-bold text-slate-800">42.5h</p>
            </div>
          </div>
        </div>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 flex-1 pb-10">
        {/* Continue Learning (Main Feature) */}
        <div className="lg:col-span-8 flex flex-col gap-6 h-full">
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden flex-1 shadow-sm flex flex-col min-h-[400px]">
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="font-bold text-lg">Continue Learning</h2>
              <a href="#" className="text-indigo-600 text-sm font-semibold hover:underline">View Syllabus</a>
            </div>
            <div className="p-6 flex-1 flex flex-col md:flex-row gap-6">
              <div className="w-full md:w-1/2 relative group cursor-pointer h-48 md:h-auto">
                <div className="absolute inset-0 bg-black/20 rounded-2xl group-hover:bg-black/10 transition-all flex items-center justify-center z-10">
                  <div className="w-14 h-14 bg-white/90 backdrop-blur rounded-full flex items-center justify-center text-indigo-600 shadow-xl">
                    <svg className="w-8 h-8 fill-current" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                  </div>
                </div>
                <div className="h-full w-full bg-slate-200 rounded-2xl overflow-hidden relative">
                  <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600" className="h-full w-full object-cover" alt="Video Thumbnail" />
                </div>
              </div>
              <div className="w-full md:w-1/2 flex flex-col justify-center">
                <span className="text-xs font-bold text-indigo-600 bg-indigo-50 w-max px-2 py-1 rounded mb-4">MODULE 4: ADVANCED PATTERNS</span>
                <h3 className="text-xl font-bold mb-2">Advanced Server Actions & Data Fetching</h3>
                <p className="text-slate-500 text-sm mb-6 leading-relaxed">Learn how to optimize your Next.js application using optimistic UI updates and robust server action patterns.</p>
                <div className="space-y-2 mt-auto">
                  <div className="flex justify-between text-xs font-bold mb-1">
                    <span className="text-slate-600">Overall Course Progress</span>
                    <span className="text-indigo-600">78%</span>
                  </div>
                  <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                    <div className="bg-indigo-600 h-full w-[78%] rounded-full"></div>
                  </div>
                </div>
              </div>
            </div>
            <div className="px-6 py-4 bg-slate-50 flex items-center justify-between border-t border-slate-100">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-slate-300"></div>
                <span className="text-sm font-medium">Instructor: Sarah Drasner</span>
              </div>
              <button className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-100 hover:bg-indigo-700">Resume Lesson</button>
            </div>
          </div>
        </div>

        {/* Sidebar Content */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Upcoming Quizzes */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
            <h2 className="font-bold text-lg mb-4">Upcoming Quizzes</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-3 rounded-2xl border border-slate-100 hover:border-indigo-100 transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-500 flex flex-col items-center justify-center font-bold">
                  <span className="text-sm leading-none">24</span>
                  <span className="text-[10px] uppercase leading-none">Oct</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold truncate">API Security Fundamentals</h4>
                  <p className="text-xs text-slate-500">Next.js Masterclass</p>
                </div>
                <button className="text-slate-300 hover:text-indigo-600"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg></button>
              </div>
              <div className="flex items-center gap-4 p-3 rounded-2xl border border-slate-100 hover:border-indigo-100 transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex flex-col items-center justify-center font-bold">
                  <span className="text-sm leading-none">28</span>
                  <span className="text-[10px] uppercase leading-none">Oct</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-sm font-bold truncate">Relational DB Schema Design</h4>
                  <p className="text-xs text-slate-500">Prisma & Postgres 101</p>
                </div>
                <button className="text-slate-300 hover:text-indigo-600"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg></button>
              </div>
            </div>
          </div>

          {/* Featured Course */}
          <div className="bg-indigo-600 rounded-3xl p-6 text-white relative overflow-hidden flex-1 min-h-[250px]">
            <div className="relative z-10 flex flex-col h-full">
              <h2 className="font-bold text-xl mb-2">New Workshop</h2>
              <p className="text-indigo-100 text-sm mb-4 leading-snug">Master Stripe subscriptions and global billing logic.</p>
              <div className="flex -space-x-2 mb-6 mt-auto">
                <div className="w-8 h-8 rounded-full border-2 border-indigo-600 bg-slate-300"></div>
                <div className="w-8 h-8 rounded-full border-2 border-indigo-600 bg-slate-400"></div>
                <div className="w-8 h-8 rounded-full border-2 border-indigo-600 bg-slate-500"></div>
                <div className="w-8 h-8 rounded-full border-2 border-indigo-600 bg-indigo-500 flex items-center justify-center text-[10px] font-bold">+4k</div>
              </div>
              <button className="w-full py-2.5 bg-white text-indigo-600 font-bold rounded-xl hover:bg-indigo-50 transition-colors">Pre-enroll Now</button>
            </div>
            <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-indigo-500 rounded-full blur-2xl opacity-50"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
