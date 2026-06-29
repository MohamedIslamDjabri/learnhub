import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Trophy, Flame, Target, TrendingUp, Clock, BookCheck } from "lucide-react";

export default async function AnalyticsPage() {
  const { userId } = await auth();

  if (!userId) {
    return redirect("/");
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Learning Analytics</h1>
          <p className="text-slate-500 mt-1">
            Track your daily learning velocity, course completion rates, and active study streaks.
          </p>
        </div>
        <div className="flex gap-3">
          <select className="px-4 py-2.5 bg-white border border-slate-200 text-slate-700 font-semibold text-sm rounded-xl hover:bg-slate-50 transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500">
            <option>Last 30 Days</option>
            <option>This Year</option>
            <option>All Time</option>
          </select>
        </div>
      </div>

      {/* Top Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center flex-shrink-0">
            <Clock className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Hours</p>
            <p className="text-2xl font-bold text-slate-900 mt-0.5">42.5h</p>
            <p className="text-[11px] text-teal-600 font-bold mt-1 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" /> +12% vs last month
            </p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center flex-shrink-0">
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Current Streak</p>
            <p className="text-2xl font-bold text-slate-900 mt-0.5">14 Days</p>
            <p className="text-[11px] text-slate-400 font-medium mt-1">Personal best: 21 days</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-600 flex items-center justify-center flex-shrink-0">
            <BookCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Lessons Completed</p>
            <p className="text-2xl font-bold text-slate-900 mt-0.5">28</p>
            <p className="text-[11px] text-indigo-600 font-bold mt-1">4 modules finished</p>
          </div>
        </div>

        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-violet-50 text-violet-600 flex items-center justify-center flex-shrink-0">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Certificates</p>
            <p className="text-2xl font-bold text-slate-900 mt-0.5">2</p>
            <p className="text-[11px] text-slate-400 font-medium mt-1">Next.js & Tailwind</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Chart Card */}
        <div className="lg:col-span-8 bg-white rounded-3xl border border-slate-200 p-8 shadow-sm flex flex-col justify-between min-h-[380px]">
          <div className="flex items-center justify-between border-b border-slate-100 pb-6 mb-6">
            <div>
              <h2 className="font-bold text-lg text-slate-900">Study Velocity</h2>
              <p className="text-xs text-slate-500">Hours spent learning per week</p>
            </div>
            <span className="text-xs font-bold bg-indigo-50 text-indigo-600 px-3 py-1.5 rounded-xl">
              Avg 6.2h / wk
            </span>
          </div>

          {/* Simple Clean Bar Chart Representation */}
          <div className="flex items-end justify-between gap-4 h-52 pt-8 px-4 border-b border-slate-100 pb-4">
            {[
              { day: "Mon", h: "60%", val: "4.2h" },
              { day: "Tue", h: "40%", val: "2.5h" },
              { day: "Wed", h: "85%", val: "5.8h" },
              { day: "Thu", h: "100%", val: "7.1h" },
              { day: "Fri", h: "45%", val: "3.0h" },
              { day: "Sat", h: "75%", val: "5.0h" },
              { day: "Sun", h: "30%", val: "1.8h" },
            ].map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                <span className="text-[10px] font-bold text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity">
                  {d.val}
                </span>
                <div
                  className="w-full max-w-[40px] bg-indigo-100 group-hover:bg-indigo-600 rounded-xl transition-all duration-300"
                  style={{ height: d.h }}
                />
                <span className="text-xs font-semibold text-slate-600 pt-2">{d.day}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between pt-6 text-xs text-slate-500">
            <span className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-600 inline-block" /> This Week
            </span>
            <span>Total: 29.4 hours logged</span>
          </div>
        </div>

        {/* Breakdown Card */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-slate-200 p-8 shadow-sm flex flex-col gap-6">
          <h2 className="font-bold text-lg text-slate-900">Course Breakdown</h2>
          
          <div className="space-y-6 flex-1 flex flex-col justify-center">
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-800">Next.js Masterclass</span>
                <span className="text-indigo-600">78%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-indigo-600 h-full w-[78%] rounded-full" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-800">Prisma & Postgres 101</span>
                <span className="text-teal-600">45%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-teal-500 h-full w-[45%] rounded-full" />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-800">UI/UX Design Systems</span>
                <span className="text-amber-600">92%</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-full w-[92%] rounded-full" />
              </div>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-100 text-center mt-auto">
            <Target className="w-6 h-6 text-indigo-600 mx-auto mb-2" />
            <p className="text-xs font-bold text-slate-800">Weekly Goal: 30 Hours</p>
            <p className="text-[11px] text-slate-500 mt-0.5">You're only 36 minutes away!</p>
          </div>
        </div>
      </div>
    </div>
  );
}
