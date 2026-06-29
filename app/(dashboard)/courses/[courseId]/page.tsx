import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, File, PlayCircle } from "lucide-react";

export default async function CourseOverviewPage({
  params
}: {
  params: { courseId: string }
}) {
  const { userId } = await auth();

  if (!userId) {
    return redirect("/");
  }

  const { courseId } = await params;

  const course = await db.course.findUnique({
    where: {
      id: courseId,
      isPublished: true,
    },
    include: {
      modules: {
        where: {
          isPublished: true,
        },
        include: {
          lessons: {
            where: {
              isPublished: true,
            },
            orderBy: {
              position: "asc"
            }
          }
        },
        orderBy: {
          position: "asc"
        }
      },
      instructor: true
    }
  });

  if (!course) {
    return redirect("/search");
  }

  // Check enrollment
  const dbUser = await db.user.findUnique({ where: { clerkId: userId } });
  
  let isEnrolled = false;
  if (dbUser) {
    const enrollment = await db.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId: dbUser.id,
          courseId: course.id,
        }
      }
    });
    isEnrolled = !!enrollment;
  }

  return (
    <div className="flex flex-col max-w-7xl mx-auto pb-20">
      <div className="w-full h-[300px] md:h-[400px] relative bg-slate-900 overflow-hidden">
        {course.imageUrl ? (
          <>
            <div className="absolute inset-0 bg-black/60 z-10" />
            <Image 
              src={course.imageUrl} 
              alt={course.title} 
              fill 
              className="object-cover" 
              referrerPolicy="no-referrer"
            />
          </>
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-900 to-slate-900 z-10" />
        )}
        <div className="absolute inset-0 z-20 flex flex-col justify-center px-6 md:px-12 max-w-4xl">
          <div className="flex items-center gap-x-2 text-indigo-200 text-sm font-semibold mb-4 uppercase tracking-wider">
            {course.level}
          </div>
          <h1 className="text-3xl md:text-5xl font-extrabold text-white mb-4 leading-tight">
            {course.title}
          </h1>
          <p className="text-slate-300 md:text-lg mb-8 line-clamp-2">
            {course.description || "No description provided."}
          </p>
          <div className="flex items-center gap-x-4">
            {isEnrolled ? (
              <Link href={`/courses/${course.id}/lessons`}>
                <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition">
                  Continue Learning
                </button>
              </Link>
            ) : (
              <div className="flex items-center gap-x-4">
                <button className="bg-white hover:bg-slate-100 text-slate-900 px-8 py-3 rounded-full font-bold shadow-lg transition">
                  {course.price ? `Enroll for $${course.price}` : "Enroll for Free"}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="px-6 md:px-12 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-12">
          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">About this course</h2>
            <div className="prose prose-slate max-w-none text-slate-600">
              {course.description}
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Course Content</h2>
            <div className="border rounded-2xl overflow-hidden bg-white shadow-sm">
              {course.modules.map((module, index) => (
                <div key={module.id} className="border-b last:border-b-0">
                  <div className="p-4 bg-slate-50 flex items-center justify-between font-semibold text-slate-800">
                    <span>Module {index + 1}: {module.title}</span>
                    <span className="text-xs font-normal text-slate-500">{module.lessons.length} lessons</span>
                  </div>
                  <div className="p-2 space-y-1">
                    {module.lessons.map((lesson) => (
                      <div key={lesson.id} className="flex items-center gap-x-3 p-3 hover:bg-slate-50 rounded-lg transition">
                        <PlayCircle className="h-5 w-5 text-indigo-500" />
                        <span className="text-sm font-medium text-slate-700">{lesson.title}</span>
                        {lesson.isFree && !isEnrolled && (
                          <span className="ml-auto bg-teal-100 text-teal-800 text-xs font-bold px-2 py-1 rounded">Preview</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <div className="bg-white border p-6 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4">Instructor</h3>
            <div className="flex items-center gap-x-4 mb-4">
              <div className="h-12 w-12 rounded-full bg-slate-200 overflow-hidden relative">
                {course.instructor?.imageUrl ? (
                  <Image src={course.instructor.imageUrl} alt="Instructor" fill className="object-cover" />
                ) : (
                  <div className="h-full w-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xl">
                    {course.instructor?.firstName?.charAt(0) || "I"}
                  </div>
                )}
              </div>
              <div>
                <p className="font-bold text-slate-900">
                  {course.instructor?.firstName} {course.instructor?.lastName}
                </p>
                <p className="text-sm text-slate-500">Course Instructor</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
