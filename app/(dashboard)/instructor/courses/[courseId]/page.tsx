import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { ArrowLeft, LayoutDashboard, ListChecks, DollarSign, FileVideo } from "lucide-react";
import Link from "next/link";
// We would create specific form components for these

export default async function CourseIdPage({
  params
}: {
  params: { courseId: string }
}) {
  const { userId } = await auth();

  if (!userId) {
    return redirect("/");
  }

  // Get user details
  const user = await db.user.findUnique({
    where: { clerkId: userId }
  });

  if (!user) {
    return redirect("/");
  }

  // Need to await params in next 15+
  const { courseId } = await params;

  const course = await db.course.findUnique({
    where: {
      id: courseId,
      instructorId: user.id
    },
    include: {
      modules: {
        orderBy: {
          position: "asc",
        },
      },
    }
  });

  if (!course) {
    return redirect("/instructor/courses");
  }

  const requiredFields = [
    course.title,
    course.description,
    course.imageUrl,
    course.price,
    course.modules.some(module => module.isPublished)
  ];

  const totalFields = requiredFields.length;
  const completedFields = requiredFields.filter(Boolean).length;

  const completionText = `(${completedFields}/${totalFields})`;
  const isComplete = requiredFields.every(Boolean);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <Link href="/instructor/courses" className="flex items-center text-sm hover:opacity-75 transition mb-6 text-slate-500">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to course list
      </Link>
      
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-y-2">
          <h1 className="text-2xl font-bold text-slate-900">
            Course setup
          </h1>
          <span className="text-sm text-slate-500">
            Complete all fields {completionText}
          </span>
        </div>
        <div className="flex items-center gap-x-2">
          {/* Publish / Unpublish actions here */}
          <button 
            disabled={!isComplete} 
            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 border border-slate-200 hover:bg-slate-100 h-10 px-4 py-2"
          >
            {course.isPublished ? "Unpublish" : "Publish"}
          </button>
          <button className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:pointer-events-none disabled:opacity-50 bg-red-600 text-white hover:bg-red-700 h-10 px-4 py-2">
            Delete
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-16">
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-x-2 mb-4">
              <div className="p-2 bg-indigo-100 rounded-full text-indigo-700">
                <LayoutDashboard className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-semibold text-slate-900">
                Customize your course
              </h2>
            </div>
            
            <div className="p-4 bg-white border rounded-xl shadow-sm mb-4">
              <div className="font-medium flex items-center justify-between">
                Course title
                <button className="text-sm text-indigo-600 hover:text-indigo-800">Edit</button>
              </div>
              <p className="text-sm mt-2 text-slate-600">{course.title}</p>
            </div>

            <div className="p-4 bg-white border rounded-xl shadow-sm mb-4">
              <div className="font-medium flex items-center justify-between">
                Course description
                <button className="text-sm text-indigo-600 hover:text-indigo-800">Edit</button>
              </div>
              <p className="text-sm mt-2 text-slate-600 italic">
                {course.description || "No description"}
              </p>
            </div>

            <div className="p-4 bg-white border rounded-xl shadow-sm">
              <div className="font-medium flex items-center justify-between">
                Course image
                <button className="text-sm text-indigo-600 hover:text-indigo-800">Edit</button>
              </div>
              {course.imageUrl ? (
                <div className="relative aspect-video mt-2">
                  {/* Image component here */}
                  <div className="w-full h-full bg-slate-200 rounded-lg"></div>
                </div>
              ) : (
                <div className="flex items-center justify-center h-60 bg-slate-100 rounded-lg mt-2">
                  <FileVideo className="h-10 w-10 text-slate-400" />
                </div>
              )}
            </div>
          </div>
        </div>
        
        <div className="space-y-6">
          <div>
            <div className="flex items-center gap-x-2 mb-4">
              <div className="p-2 bg-indigo-100 rounded-full text-indigo-700">
                <ListChecks className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-semibold text-slate-900">
                Course modules
              </h2>
            </div>
            
            <div className="p-4 bg-white border rounded-xl shadow-sm">
              <div className="font-medium flex items-center justify-between mb-4">
                Course modules
                <button className="text-sm text-indigo-600 hover:text-indigo-800 flex items-center">
                  <ListChecks className="h-4 w-4 mr-1" />
                  Add module
                </button>
              </div>
              
              {course.modules.length === 0 ? (
                <p className="text-sm text-slate-500 italic">No modules</p>
              ) : (
                <div className="space-y-2">
                  {course.modules.map((module) => (
                    <div key={module.id} className="flex items-center justify-between p-3 bg-slate-50 border rounded-lg">
                      <span className="text-sm font-medium">{module.title}</span>
                      <div className="flex items-center gap-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-semibold ${module.isPublished ? 'bg-teal-100 text-teal-800' : 'bg-slate-200 text-slate-800'}`}>
                          {module.isPublished ? "Published" : "Draft"}
                        </span>
                        <Link href={`/instructor/courses/${course.id}/modules/${module.id}`} className="text-indigo-600 text-sm hover:underline">
                          Edit
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-x-2 mb-4">
              <div className="p-2 bg-indigo-100 rounded-full text-indigo-700">
                <DollarSign className="h-6 w-6" />
              </div>
              <h2 className="text-xl font-semibold text-slate-900">
                Sell your course
              </h2>
            </div>
            
            <div className="p-4 bg-white border rounded-xl shadow-sm">
              <div className="font-medium flex items-center justify-between">
                Course price
                <button className="text-sm text-indigo-600 hover:text-indigo-800">Edit</button>
              </div>
              <p className="text-sm mt-2 text-slate-600">
                {course.price ? `$${course.price}` : "No price"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
