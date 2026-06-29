import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/db";
import { Search } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default async function SearchPage({
  searchParams
}: {
  searchParams: { title?: string, categoryId?: string }
}) {
  const { userId } = await auth();
  
  // Need to await searchParams in next 15+
  const params = await searchParams;

  const courses = await db.course.findMany({
    where: {
      isPublished: true,
      title: {
        contains: params.title || "",
        mode: "insensitive",
      }
    },
    include: {
      modules: {
        include: {
          lessons: true
        }
      },
      instructor: true
    },
    orderBy: {
      createdAt: "desc"
    }
  });

  return (
    <div className="p-6 space-y-6 max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Browse Courses</h1>
        <p className="text-slate-500">Discover new topics and expand your knowledge.</p>
      </div>

      <div className="relative max-w-xl">
        <Search className="absolute h-4 w-4 top-3 left-3 text-slate-400" />
        <input 
          className="w-full bg-white border border-slate-200 pl-10 pr-4 py-2 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition"
          placeholder="Search for a course..."
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pt-6">
        {courses.length === 0 ? (
          <div className="col-span-full text-center py-12 text-slate-500">
            No courses found.
          </div>
        ) : (
          courses.map((course) => (
            <Link key={course.id} href={`/courses/${course.id}`}>
              <div className="group hover:shadow-lg transition-all overflow-hidden border rounded-2xl bg-white flex flex-col h-full hover:-translate-y-1">
                <div className="relative w-full aspect-video bg-slate-100 overflow-hidden">
                  {course.imageUrl ? (
                    <Image
                      fill
                      src={course.imageUrl}
                      alt={course.title}
                      className="object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                  ) : (
                    <div className="flex items-center justify-center h-full w-full bg-gradient-to-br from-indigo-50 to-violet-50">
                      <span className="text-indigo-200 font-bold text-xl uppercase">{course.title.substring(0, 2)}</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-col p-4 flex-1">
                  <h3 className="text-lg font-bold group-hover:text-indigo-700 transition line-clamp-2 mb-1">
                    {course.title}
                  </h3>
                  <p className="text-xs text-slate-500 mb-2">
                    {course.instructor?.firstName} {course.instructor?.lastName}
                  </p>
                  
                  <div className="flex items-center gap-x-2 text-sm md:text-xs mb-4">
                    <div className="flex items-center gap-x-1 text-slate-500">
                      <div className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded-full text-xs font-semibold">
                        {course.modules.length} Modules
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-auto flex items-center justify-between">
                    <p className="text-md md:text-sm font-bold text-slate-900">
                      {course.price === 0 || !course.price ? "Free" : `$${course.price}`}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          ))
        )}
      </div>
    </div>
  );
}
