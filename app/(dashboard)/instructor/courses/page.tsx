import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import Link from "next/link";
import { PlusCircle, Edit, Trash, Eye } from "lucide-react";
import Image from "next/image";

export default async function InstructorCoursesPage() {
  const { userId } = await auth();

  if (!userId) {
    return redirect("/");
  }

  // Get user details to get id
  const user = await db.user.findUnique({
    where: { clerkId: userId }
  });

  if (!user) {
    return redirect("/");
  }

  const courses = await db.course.findMany({
    where: {
      instructorId: user.id
    },
    orderBy: {
      createdAt: "desc"
    }
  });

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">My Courses</h1>
          <p className="text-slate-500">Manage your course catalog</p>
        </div>
        <Link 
          href="/instructor/courses/create"
          className="inline-flex items-center justify-center rounded-full bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow hover:bg-indigo-700 transition"
        >
          <PlusCircle className="h-4 w-4 mr-2" />
          New Course
        </Link>
      </div>

      <div className="bg-white border rounded-2xl shadow-sm overflow-hidden">
        {courses.length === 0 ? (
          <div className="flex flex-col items-center justify-center p-12 text-slate-500">
            <p className="mb-4">You haven't created any courses yet.</p>
            <Link 
              href="/instructor/courses/create"
              className="inline-flex items-center justify-center rounded-full bg-indigo-100 text-indigo-700 px-4 py-2 text-sm font-medium hover:bg-indigo-200 transition"
            >
              Create your first course
            </Link>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b">
                <tr>
                  <th scope="col" className="px-6 py-4 font-medium">Course</th>
                  <th scope="col" className="px-6 py-4 font-medium">Price</th>
                  <th scope="col" className="px-6 py-4 font-medium">Status</th>
                  <th scope="col" className="px-6 py-4 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {courses.map((course) => (
                  <tr key={course.id} className="bg-white border-b hover:bg-slate-50 transition">
                    <td className="px-6 py-4 font-medium text-slate-900 flex items-center gap-3">
                      <div className="relative h-10 w-16 bg-slate-100 rounded overflow-hidden flex-shrink-0">
                        {course.imageUrl ? (
                           <Image fill src={course.imageUrl} alt={course.title} className="object-cover" referrerPolicy="no-referrer" />
                        ) : (
                           <div className="h-full w-full bg-indigo-50" />
                        )}
                      </div>
                      <span className="line-clamp-1">{course.title}</span>
                    </td>
                    <td className="px-6 py-4">
                      {course.price === null || course.price === 0 ? "Free" : `$${course.price}`}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded-full text-xs font-semibold ${course.isPublished ? 'bg-teal-100 text-teal-800' : 'bg-slate-100 text-slate-800'}`}>
                        {course.isPublished ? "Published" : "Draft"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right space-x-2">
                      <Link href={`/courses/${course.id}`} className="text-slate-500 hover:text-indigo-600 inline-block p-1">
                        <Eye className="h-4 w-4" />
                      </Link>
                      <Link href={`/instructor/courses/${course.id}`} className="text-slate-500 hover:text-amber-600 inline-block p-1">
                        <Edit className="h-4 w-4" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
