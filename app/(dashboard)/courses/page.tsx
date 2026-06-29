import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import Link from "next/link";
import Image from "next/image";

export default async function MyCoursesPage() {
  const { userId } = await auth();

  if (!userId) {
    return redirect("/");
  }

  const enrollments = await db.enrollment.findMany({
    where: {
      user: {
        clerkId: userId,
      },
    },
    include: {
      course: {
        include: {
          instructor: true,
          modules: {
            include: {
              lessons: true,
            },
          },
        },
      },
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">My Courses</h1>
        <p className="text-slate-500 mt-1">
          Continue where you left off or explore your completed courses.
        </p>
      </div>

      {enrollments.length === 0 ? (
        <div className="text-center p-16 border-2 border-dashed rounded-3xl bg-white mt-8 shadow-sm">
          <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
          </div>
          <h3 className="text-xl font-bold text-slate-900 mb-2">No courses enrolled</h3>
          <p className="text-slate-500 max-w-sm mx-auto mb-6">
            You haven't enrolled in any courses yet. Browse our catalog to get started.
          </p>
          <Link
            href="/search"
            className="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all"
          >
            Browse Catalog
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8">
          {enrollments.map((enrollment) => {
            const course = enrollment.course;
            const totalLessons = course.modules.reduce(
              (acc, m) => acc + m.lessons.length,
              0
            );

            return (
              <Link key={enrollment.id} href={`/courses/${course.id}`}>
                <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all group flex flex-col h-full">
                  <div className="relative aspect-video w-full bg-slate-100 overflow-hidden">
                    {course.imageUrl ? (
                      <Image
                        src={course.imageUrl}
                        alt={course.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                    ) : (
                      <div className="flex items-center justify-center h-full w-full bg-gradient-to-br from-indigo-50 to-violet-50 text-indigo-300 font-bold text-xl uppercase">
                        {course.title.substring(0, 2)}
                      </div>
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <span className="text-[10px] font-bold tracking-wider uppercase bg-indigo-50 text-indigo-600 px-2.5 py-1 rounded-md w-max mb-3">
                      {course.level}
                    </span>
                    <h3 className="font-bold text-lg text-slate-900 group-hover:text-indigo-600 transition-colors line-clamp-2 mb-2">
                      {course.title}
                    </h3>
                    <p className="text-slate-500 text-xs mb-6">
                      Instructor: {course.instructor?.firstName || "Unknown"} {course.instructor?.lastName || ""}
                    </p>

                    <div className="mt-auto space-y-2">
                      <div className="flex justify-between text-xs font-bold text-slate-600">
                        <span>{totalLessons} Lessons</span>
                        <span className="text-indigo-600">Enrolled</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div className="bg-indigo-600 h-full w-[15%] rounded-full"></div>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
