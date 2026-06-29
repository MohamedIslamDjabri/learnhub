import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Calendar, Clock, Video, BookOpen, AlertCircle, CheckCircle2 } from "lucide-react";

const scheduleItems = [
  {
    id: 1,
    title: "API Security Fundamentals Live Workshop",
    course: "Next.js Masterclass",
    date: "Today, Oct 24",
    time: "2:00 PM - 3:30 PM EST",
    type: "Live Workshop",
    instructor: "Sarah Drasner",
    status: "upcoming",
    badgeColor: "bg-orange-50 text-orange-600 border-orange-100",
  },
  {
    id: 2,
    title: "Module 4 Quiz Deadline",
    course: "Advanced Server Actions & Data Fetching",
    date: "Tomorrow, Oct 25",
    time: "11:59 PM EST",
    type: "Deadline",
    instructor: "Sarah Drasner",
    status: "pending",
    badgeColor: "bg-red-50 text-red-600 border-red-100",
  },
  {
    id: 3,
    title: "Office Hours: Relational DB Schema Design",
    course: "Prisma & Postgres 101",
    date: "Monday, Oct 28",
    time: "4:00 PM - 5:00 PM EST",
    type: "Q&A Session",
    instructor: "Alex Rivera",
    status: "upcoming",
    badgeColor: "bg-blue-50 text-blue-600 border-blue-100",
  },
  {
    id: 4,
    title: "Stripe Subscriptions & Global Billing Code-along",
    course: "New Workshop",
    date: "Wednesday, Oct 30",
    time: "1:00 PM - 3:00 PM EST",
    type: "Interactive Workshop",
    instructor: "David Kim",
    status: "upcoming",
    badgeColor: "bg-indigo-50 text-indigo-600 border-indigo-100",
  },
];

export default async function SchedulePage() {
  const { userId } = await auth();

  if (!userId) {
    return redirect("/");
  }

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Learning Schedule</h1>
          <p className="text-slate-500 mt-1">
            Keep track of upcoming live office hours, assignment deadlines, and interactive workshops.
          </p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2.5 bg-white border border-slate-200 text-slate-700 font-semibold text-sm rounded-xl hover:bg-slate-50 transition-colors shadow-sm">
            Sync Calendar
          </button>
          <button className="px-5 py-2.5 bg-indigo-600 text-white font-semibold text-sm rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100">
            + Book Office Hours
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Schedule List */}
        <div className="lg:col-span-8 space-y-4">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Upcoming Events</h2>
          
          <div className="space-y-4">
            {scheduleItems.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-6"
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 border border-slate-100 flex flex-col items-center justify-center font-bold flex-shrink-0 text-slate-800">
                    <span className="text-lg leading-none">{item.date.split(" ")[1] || "24"}</span>
                    <span className="text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">
                      {item.date.split(" ")[2] || "Oct"}
                    </span>
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${item.badgeColor}`}>
                        {item.type}
                      </span>
                      <span className="text-xs text-slate-400 font-medium">{item.date}</span>
                    </div>
                    <h3 className="font-bold text-base text-slate-900 hover:text-indigo-600 cursor-pointer transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-500 flex items-center gap-4 pt-1">
                      <span className="flex items-center gap-1">
                        <BookOpen className="w-3.5 h-3.5 text-slate-400" />
                        {item.course}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        {item.time}
                      </span>
                    </p>
                  </div>
                </div>

                <div className="flex sm:flex-col justify-end gap-2 sm:min-w-[140px]">
                  {item.type.includes("Workshop") || item.type.includes("Session") ? (
                    <button className="w-full py-2.5 px-4 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
                      <Video className="w-4 h-4" />
                      Join Live
                    </button>
                  ) : (
                    <button className="w-full py-2.5 px-4 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2">
                      <CheckCircle2 className="w-4 h-4" />
                      Submit Quiz
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar Mini Widget */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-6">
            <h2 className="font-bold text-lg text-slate-900">Study Tips</h2>
            <div className="p-4 rounded-2xl bg-teal-50 border border-teal-100 flex gap-3 text-teal-900">
              <AlertCircle className="w-5 h-5 text-teal-600 flex-shrink-0 mt-0.5" />
              <div className="space-y-1 text-sm">
                <p className="font-bold">Consistent Pace</p>
                <p className="text-xs text-teal-700 leading-relaxed">
                  Students who join at least 1 live Q&A session per week are 85% more likely to complete their course certification.
                </p>
              </div>
            </div>

            <div className="border-t border-slate-100 pt-6 space-y-4">
              <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Instructors Online</h3>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center text-xs ring-2 ring-white">
                    SD
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">Sarah Drasner</p>
                    <p className="text-[10px] text-teal-600 font-medium">● Available for Q&A</p>
                  </div>
                </div>
                <button className="text-xs font-bold text-indigo-600 hover:underline">Message</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
