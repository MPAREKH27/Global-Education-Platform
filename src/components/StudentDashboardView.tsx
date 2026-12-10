import React, { useMemo, useState } from 'react';
import { Award, BookOpen, Check, Edit3, Play } from 'lucide-react';
import {
  Course,
  IssuedCertificate,
  StudentState,
  ViewRoute
} from '../types/education';
import { SUBSCRIPTION_PLANS } from '../data/courses';

interface StudentDashboardViewProps {
  courses: Course[];
  student: StudentState;
  onUpdateProfile: (name: string, email: string, region: string) => void;
  onLaunchPlayer: (courseId: string) => void;
  onViewCertificate: (certificate: IssuedCertificate) => void;
  onNavigate: (view: ViewRoute) => void;
}

export const StudentDashboardView: React.FC<StudentDashboardViewProps> = ({
  courses,
  student,
  onUpdateProfile,
  onLaunchPlayer,
  onViewCertificate,
  onNavigate
}) => {
  const [editingProfile, setEditingProfile] = useState(false);
  const [nameInput, setNameInput] = useState(student.studentName);
  const [emailInput, setEmailInput] = useState(student.studentEmail);
  const [regionInput, setRegionInput] = useState(student.region);

  const activePlan =
    SUBSCRIPTION_PLANS.find((p) => p.id === student.activePlanId) ?? SUBSCRIPTION_PLANS[0];

  const hasUnlimitedAccess = student.activePlanId === 'pro' || student.activePlanId === 'team';

  const accessibleCourses = useMemo(() => {
    return courses.filter(
      (course) =>
        Boolean(student.enrollments[course.id]) ||
        (hasUnlimitedAccess && course.includedInPro)
    );
  }, [courses, student.enrollments, hasUnlimitedAccess]);

  const stats = useMemo(() => {
    let completedLessons = 0;
    let totalLessons = 0;
    let earnedCredits = 0;

    accessibleCourses.forEach((course) => {
      const lessonCount = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
      const doneCount = student.enrollments[course.id]?.completedLessonIds.length ?? 0;
      totalLessons += lessonCount;
      completedLessons += doneCount;
      if (doneCount >= lessonCount && lessonCount > 0) {
        earnedCredits += course.creditHours;
      }
    });

    return {
      activeCourseCount: accessibleCourses.length,
      completedLessons,
      totalLessons,
      earnedCredits,
      certificateCount: student.certificates.length
    };
  }, [accessibleCourses, student.enrollments, student.certificates.length]);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile(
      nameInput.trim() || student.studentName,
      emailInput.trim() || student.studentEmail,
      regionInput.trim() || student.region
    );
    setEditingProfile(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Top Student Profile Header */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        {editingProfile ? (
          <form onSubmit={handleSaveProfile} className="w-full grid grid-cols-1 sm:grid-cols-4 gap-4 items-end">
            <div>
              <label htmlFor="profile-name" className="block text-xs font-medium text-slate-600 mb-1">
                Student Full Name
              </label>
              <input
                id="profile-name"
                type="text"
                required
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-700"
              />
            </div>
            <div>
              <label htmlFor="profile-email" className="block text-xs font-medium text-slate-600 mb-1">
                Email Address
              </label>
              <input
                id="profile-email"
                type="email"
                required
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-700"
              />
            </div>
            <div>
              <label htmlFor="profile-region" className="block text-xs font-medium text-slate-600 mb-1">
                Study Region
              </label>
              <input
                id="profile-region"
                type="text"
                value={regionInput}
                onChange={(e) => setRegionInput(e.target.value)}
                className="w-full px-3 py-2 text-sm border border-slate-200 rounded-lg focus:outline-none focus:border-blue-700"
              />
            </div>
            <div className="flex items-center gap-2">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                Save
              </button>
              <button
                type="button"
                onClick={() => setEditingProfile(false)}
                className="px-3 py-2 text-xs font-medium text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <>
            <div className="space-y-1.5">
              <p className="text-xs text-slate-500 font-medium">
                Student Dashboard · {student.region}
              </p>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
                {student.studentName}
              </h1>
              <p className="text-sm text-slate-600">
                {student.studentEmail} · Membership:{' '}
                <span className="font-semibold text-slate-900">
                  {activePlan.name} ({student.activePlanId === 'free' ? 'Free Tier' : student.activeCadence})
                </span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setEditingProfile(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                Edit Learner Profile
              </button>
              <button
                type="button"
                onClick={() => onNavigate('subscriptions')}
                className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer"
              >
                {student.activePlanId === 'free' ? 'Upgrade to Global Pro' : 'Manage Membership'}
              </button>
            </div>
          </>
        )}
      </div>

      {/* KPI Summary Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Accessible Courses</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 mt-1 tabular-nums">
            {stats.activeCourseCount}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Lessons Completed</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 mt-1 tabular-nums">
            {stats.completedLessons} / {stats.totalLessons}
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Credit Hours Earned</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 mt-1 tabular-nums">
            {stats.earnedCredits} hrs
          </p>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <p className="text-xs font-medium text-slate-500">Verified Certificates</p>
          <p className="font-mono text-2xl font-semibold text-slate-900 mt-1 tabular-nums">
            {stats.certificateCount}
          </p>
        </div>
      </div>

      {/* Enrolled Courses Progress Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Active Course Enrollments
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('courses')}
            className="text-xs font-semibold text-blue-700 hover:underline cursor-pointer"
          >
            Browse Full Catalog
          </button>
        </div>

        {accessibleCourses.length === 0 ? (
          <div className="p-10 text-center space-y-3">
            <BookOpen className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
            <p className="text-sm text-slate-600">
              You have not enrolled in any courses yet.
            </p>
            <button
              type="button"
              onClick={() => onNavigate('courses')}
              className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 cursor-pointer"
            >
              Explore Online Courses
            </button>
          </div>
        ) : (
          <div className="divide-y divide-slate-200">
            {accessibleCourses.map((course) => {
              const lessonTotal = course.modules.reduce((a, m) => a + m.lessons.length, 0);
              const doneCount = student.enrollments[course.id]?.completedLessonIds.length ?? 0;
              const pct = lessonTotal ? Math.round((doneCount / lessonTotal) * 100) : 0;
              const cert = student.certificates.find((c) => c.courseId === course.id);

              return (
                <div
                  key={course.id}
                  className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-6"
                >
                  <div className="space-y-1 max-w-xl">
                    <p className="text-xs text-slate-500 font-medium tabular-nums">
                      {course.code} · {course.discipline} · {course.creditHours} Credit Hours
                    </p>
                    <h3 className="font-display text-base font-semibold text-slate-900">
                      {course.title}
                    </h3>
                    <p className="text-xs text-slate-600">{course.instructorName}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center gap-5 shrink-0">
                    <div className="w-44 space-y-1.5">
                      <div className="flex justify-between text-xs tabular-nums">
                        <span className="text-slate-500">
                          {doneCount}/{lessonTotal} lessons
                        </span>
                        <span className="font-mono font-medium text-slate-900">{pct}%</span>
                      </div>
                      <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                        <div
                          className={`h-full transition-all ${
                            pct === 100 ? 'bg-emerald-600' : 'bg-blue-700'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {cert && (
                        <button
                          type="button"
                          onClick={() => onViewCertificate(cert)}
                          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 cursor-pointer"
                        >
                          <Award className="w-3.5 h-3.5" aria-hidden="true" />
                          Certificate
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onLaunchPlayer(course.id)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5" aria-hidden="true" />
                        {pct === 100 ? 'Review Course' : 'Resume Classroom'}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Billing & Enrollment Receipts Table */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="font-display text-lg font-semibold text-slate-900">
            Tuition &amp; Subscription Ledger
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
                <th className="py-3 px-6">Order Reference</th>
                <th className="py-3 px-6">Date</th>
                <th className="py-3 px-6">Items</th>
                <th className="py-3 px-6">Billing Type</th>
                <th className="py-3 px-6">Status</th>
                <th className="py-3 px-6 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {student.orders.map((order) => (
                <tr key={order.id} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-6 font-mono text-xs text-slate-900">
                    {order.orderNumber}
                  </td>
                  <td className="py-3.5 px-6 font-mono text-xs text-slate-600 tabular-nums">
                    {order.createdAt}
                  </td>
                  <td className="py-3.5 px-6 text-slate-800">{order.itemsSummary}</td>
                  <td className="py-3.5 px-6 text-xs text-slate-600">{order.billingType}</td>
                  <td className="py-3.5 px-6 text-xs font-semibold text-emerald-700">
                    {order.status}
                  </td>
                  <td className="py-3.5 px-6 text-right font-mono font-medium text-slate-900 tabular-nums">
                    ${order.totalUsd}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
