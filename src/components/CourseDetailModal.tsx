import React from 'react';
import { Check, Play, ShoppingBag, X } from 'lucide-react';
import { Course } from '../types/education';
import { CourseDiagramCover } from './Diagrams';

interface CourseDetailModalProps {
  course: Course | null;
  isEnrolled: boolean;
  hasPlanAccess: boolean;
  onClose: () => void;
  onAddCourseToBag: (course: Course) => void;
  onLaunchPlayer: (courseId: string) => void;
}

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({
  course,
  isEnrolled,
  hasPlanAccess,
  onClose,
  onAddCourseToBag,
  onLaunchPlayer
}) => {
  if (!course) return null;

  const canLaunch = isEnrolled || (hasPlanAccess && course.includedInPro);
  const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
          <div className="flex items-center gap-2 text-xs text-slate-500 font-medium tabular-nums">
            <span className="font-mono text-slate-700">{course.code}</span>
            <span aria-hidden="true">·</span>
            <span>{course.discipline}</span>
            <span aria-hidden="true">·</span>
            <span>{course.level}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close syllabus modal"
            className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
            <div className="md:col-span-5 aspect-[4/3] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
              {course.coverImage ? (
                <img
                  src={course.coverImage}
                  alt={course.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <CourseDiagramCover variant={course.diagramVariant ?? 'commerce'} />
              )}
            </div>

            <div className="md:col-span-7 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <h2
                  id="course-modal-title"
                  className="font-display text-2xl font-bold text-slate-900 leading-tight"
                >
                  {course.title}
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">{course.subtitle}</p>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-3 border-t border-slate-100 text-xs tabular-nums">
                <div>
                  <p className="text-slate-500">Duration</p>
                  <p className="font-semibold text-slate-900 mt-0.5">{course.durationWeeks} Weeks</p>
                </div>
                <div>
                  <p className="text-slate-500">Credits</p>
                  <p className="font-semibold text-slate-900 mt-0.5">{course.creditHours} Hours</p>
                </div>
                <div>
                  <p className="text-slate-500">Curriculum</p>
                  <p className="font-semibold text-slate-900 mt-0.5">{totalLessons} Lessons</p>
                </div>
              </div>

              <div className="text-xs text-slate-600">
                Led by <span className="font-semibold text-slate-900">{course.instructorName}</span>{' '}
                — {course.instructorRole}, {course.instructorInstitution}
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-200">
            <h3 className="font-display text-base font-semibold text-slate-900">
              Verified Learning Outcomes
            </h3>
            <ul className="space-y-2">
              {course.outcomes.map((outcome) => (
                <li key={outcome} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3 pt-4 border-t border-slate-200">
            <h3 className="font-display text-base font-semibold text-slate-900">
              Course Syllabus
            </h3>
            <div className="space-y-3">
              {course.modules.map((mod) => (
                <div
                  key={mod.id}
                  className="border border-slate-200 rounded-lg divide-y divide-slate-100"
                >
                  <div className="px-4 py-3 bg-slate-50 text-sm font-semibold text-slate-900">
                    {mod.title}
                  </div>
                  {mod.lessons.map((lesson, idx) => (
                    <div
                      key={lesson.id}
                      className="px-4 py-3 flex items-center justify-between gap-4 text-sm"
                    >
                      <div className="text-slate-800">
                        <span className="font-mono text-xs text-slate-400 mr-2 tabular-nums">
                          0{idx + 1}.
                        </span>
                        {lesson.title}
                      </div>
                      <span className="font-mono text-xs text-slate-500 shrink-0 tabular-nums">
                        {lesson.durationMinutes} min
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-4">
          <div>
            {canLaunch ? (
              <span className="text-sm font-semibold text-emerald-700">
                Full Access Active — Ready to Learn
              </span>
            ) : (
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-xl font-semibold text-slate-900 tabular-nums">
                  ${course.priceUsd}
                </span>
                <span className="text-xs text-slate-500">
                  or included with Global Pro ($39/mo annual)
                </span>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3">
            {canLaunch ? (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onLaunchPlayer(course.id);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors cursor-pointer"
              >
                <Play className="w-4 h-4" aria-hidden="true" />
                Launch Course Player
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  onAddCourseToBag(course);
                  onClose();
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                Add Course to Bag
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
