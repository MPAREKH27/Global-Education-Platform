import React, { useMemo, useState } from 'react';
import { ArrowRight, BookOpen, Check, Play, Search } from 'lucide-react';
import {
  Course,
  CourseDiscipline,
  CourseEnrollment,
  SubscriptionTierId,
  ViewRoute
} from '../types/education';
import {
  CREDENTIAL_BANNER_IMAGE,
  HERO_IMAGE,
  INSTRUCTOR_AVATAR
} from '../data/courses';
import { CourseDiagramCover } from './Diagrams';

interface StorefrontViewProps {
  courses: Course[];
  enrollments: Record<string, CourseEnrollment>;
  activePlanId: SubscriptionTierId;
  onSelectCourse: (course: Course) => void;
  onLaunchPlayer: (courseId: string) => void;
  onAddCourseToBag: (course: Course) => void;
  onNavigate: (view: ViewRoute) => void;
}

const DISCIPLINES: CourseDiscipline[] = [
  'All',
  'Computer Science',
  'Global Business',
  'Product Design',
  'Climate & Policy'
];

export const StorefrontView: React.FC<StorefrontViewProps> = ({
  courses,
  enrollments,
  activePlanId,
  onSelectCourse,
  onLaunchPlayer,
  onAddCourseToBag,
  onNavigate
}) => {
  const [selectedDiscipline, setSelectedDiscipline] = useState<CourseDiscipline>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const hasUnlimitedAccess = activePlanId === 'pro' || activePlanId === 'team';

  const filteredCourses = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return courses.filter((course) => {
      const matchesDiscipline =
        selectedDiscipline === 'All' || course.discipline === selectedDiscipline;
      const matchesQuery =
        !query ||
        course.title.toLowerCase().includes(query) ||
        course.subtitle.toLowerCase().includes(query) ||
        course.instructorName.toLowerCase().includes(query) ||
        course.code.toLowerCase().includes(query);
      return matchesDiscipline && matchesQuery;
    });
  }, [courses, selectedDiscipline, searchQuery]);

  const flagshipPhotographed = useMemo(
    () => courses.filter((c) => Boolean(c.coverImage)),
    [courses]
  );

  const specializationTracks = useMemo(
    () => courses.filter((c) => !c.coverImage),
    [courses]
  );

  const isFiltered = selectedDiscipline !== 'All' || searchQuery.trim().length > 0;

  const renderCourseCard = (course: Course) => {
    const isEnrolled = Boolean(enrollments[course.id]);
    const isUnlockedByPlan = hasUnlimitedAccess && course.includedInPro;
    const canLaunch = isEnrolled || isUnlockedByPlan;
    const totalLessons = course.modules.reduce((acc, m) => acc + m.lessons.length, 0);
    const completedCount = enrollments[course.id]?.completedLessonIds.length ?? 0;

    return (
      <article
        key={course.id}
        className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
      >
        <button
          type="button"
          onClick={() => onSelectCourse(course)}
          className="relative aspect-[4/3] w-full bg-slate-100 overflow-hidden text-left cursor-pointer"
        >
          {course.coverImage ? (
            <img
              src={course.coverImage}
              alt={course.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          ) : (
            <CourseDiagramCover variant={course.diagramVariant ?? 'commerce'} />
          )}
        </button>

        <div className="p-6 flex-1 flex flex-col justify-between gap-5">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs text-slate-500 font-medium tabular-nums">
              <span>{course.discipline}</span>
              <span aria-hidden="true">·</span>
              <span>{course.durationWeeks} Weeks</span>
              <span aria-hidden="true">·</span>
              <span>{totalLessons} Lessons</span>
            </div>

            <button
              type="button"
              onClick={() => onSelectCourse(course)}
              className="text-left block cursor-pointer"
            >
              <h3 className="font-display text-lg font-semibold text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                {course.title}
              </h3>
            </button>

            <p className="text-sm text-slate-600 leading-relaxed line-clamp-2">
              {course.subtitle}
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 space-y-4">
            <div className="flex items-center justify-between gap-2 text-xs text-slate-600">
              <span className="truncate font-medium text-slate-800">{course.instructorName}</span>
              <span className="font-mono text-slate-500 shrink-0 tabular-nums">{course.code}</span>
            </div>

            <div className="flex items-center justify-between gap-3">
              {canLaunch ? (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 tabular-nums">
                  <Check className="w-4 h-4" aria-hidden="true" />
                  {isEnrolled
                    ? `Enrolled · ${completedCount}/${totalLessons}`
                    : 'Included in Plan'}
                </span>
              ) : (
                <span className="font-mono text-base font-medium text-slate-900 tabular-nums">
                  ${course.priceUsd}
                </span>
              )}

              {canLaunch ? (
                <button
                  type="button"
                  onClick={() => onLaunchPlayer(course.id)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5" aria-hidden="true" />
                  Open Classroom
                </button>
              ) : (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSelectCourse(course)}
                    className="px-3 py-2 text-xs font-medium text-slate-700 hover:text-slate-900 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Syllabus
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddCourseToBag(course)}
                    className="px-4 py-2 text-xs font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Add to Bag
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="space-y-16 pb-20">
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-8">
              <div className="space-y-5">
                <p className="text-sm font-medium text-blue-700">
                  Accredited Global Curriculum · Winter 2026 Cohorts
                </p>
                <h1
                  className="font-display font-bold tracking-tight text-slate-900 leading-[1.08]"
                  style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)', textWrap: 'balance' }}
                >
                  Master global disciplines with verifiable academic credentials.
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-xl">
                  Self-paced technical and executive courses designed by international faculty.
                  Track lesson mastery in your student dashboard, subscribe across every track, and
                  earn serial-verified certificates.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#course-catalog"
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-800 transition-colors whitespace-nowrap shrink-0"
                >
                  Explore Courses
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => onNavigate('subscriptions')}
                  className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold text-slate-800 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Compare Subscriptions
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
                <img
                  src={HERO_IMAGE}
                  alt="International students collaborating inside the sunlit Meridian Academy glass atrium"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-6 bg-gradient-to-t from-slate-950/85 via-slate-950/45 to-transparent text-white">
                  <p className="text-xs font-medium text-slate-200">
                    Live Student Portal &amp; Serial Verification
                  </p>
                  <p className="font-display text-lg font-semibold mt-1">
                    One subscription unlocks all 6 accredited tracks and unlimited certificates.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 4-Column Institutional Proof Strip */}
          <div className="mt-12 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="font-mono text-2xl font-medium text-slate-900 tabular-nums">142</p>
              <p className="text-sm text-slate-600 mt-1">Countries with active alumni</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium text-slate-900 tabular-nums">120 hrs</p>
              <p className="text-sm text-slate-600 mt-1">Accredited interactive coursework</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium text-slate-900 tabular-nums">94.2%</p>
              <p className="text-sm text-slate-600 mt-1">Annual Pro completion rate</p>
            </div>
            <div>
              <p className="font-mono text-2xl font-medium text-slate-900 tabular-nums">100%</p>
              <p className="text-sm text-slate-600 mt-1">Publicly verifiable certificate IDs</p>
            </div>
          </div>
        </div>
      </section>

      {/* Catalog Filter Bar & Featured Flagship Courses */}
      <section id="course-catalog" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
              Online Course Catalog
            </h2>
            <p className="text-sm sm:text-base text-slate-600 max-w-2xl">
              Enroll individually per course or unlock the entire curriculum with a Global Pro
              membership.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <div className="relative">
              <Search
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search courses or faculty..."
                aria-label="Search courses or faculty"
                className="w-full sm:w-64 pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-700"
              />
            </div>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Filter courses by discipline"
          className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-lg overflow-x-auto w-fit max-w-full"
        >
          {DISCIPLINES.map((discipline) => {
            const active = selectedDiscipline === discipline;
            return (
              <button
                key={discipline}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDiscipline(discipline)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {discipline}
              </button>
            );
          })}
        </div>

        {isFiltered ? (
          filteredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredCourses.map(renderCourseCard)}
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-xl p-12 text-center space-y-3">
              <BookOpen className="w-8 h-8 text-slate-400 mx-auto" aria-hidden="true" />
              <h3 className="font-display text-lg font-semibold text-slate-900">
                No matching courses found
              </h3>
              <p className="text-sm text-slate-600">
                Try clearing your search term or switching back to all disciplines.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDiscipline('All');
                  setSearchQuery('');
                }}
                className="mt-2 px-4 py-2 text-xs font-semibold text-blue-700 bg-blue-50 rounded-lg hover:bg-blue-100 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          )
        ) : (
          <div className="space-y-14">
            {/* Row 1: Flagship Photographed Courses */}
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  Flagship Studio Courses
                </h3>
                <span className="text-xs text-slate-500 tabular-nums">3 Core Programs</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                {flagshipPhotographed.map(renderCourseCard)}
              </div>
            </div>

            {/* Row 2: Applied Specializations (Uniform Diagram Cards) */}
            <div className="space-y-5">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <h3 className="font-display text-lg font-semibold text-slate-900">
                  Applied Specializations &amp; Technical Tracks
                </h3>
                <span className="text-xs text-slate-500 tabular-nums">3 Intensive Tracks</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                {specializationTracks.map(renderCourseCard)}
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Faculty & Verifiable Credentials Proof Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-8 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-blue-700">
                Institutional Verification &amp; Academic Leadership
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold text-slate-900 leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Credentials built to be audited by employers and universities worldwide.
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Every completed curriculum generates a serialized Meridian Academy credential tied to
                your student record and faculty sign-off. Print archival PDFs or verify any serial
                code instantaneously.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pt-6 border-t border-slate-200">
              <div className="flex items-center gap-4">
                <img
                  src={INSTRUCTOR_AVATAR}
                  alt="Dr. Clara Lindqvist, Chair of Distributed Computing"
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 rounded-full object-cover border border-slate-200 shrink-0"
                />
                <div>
                  <p className="text-sm font-semibold text-slate-900">Dr. Clara Lindqvist</p>
                  <p className="text-xs text-slate-600">
                    Academic Board Chair · Zurich Systems Institute
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('certificates')}
                className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-slate-900 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Verify a Certificate
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 min-h-[260px] bg-slate-900">
            <img
              src={CREDENTIAL_BANNER_IMAGE}
              alt="Embossed Meridian Academy certificate seal and fountain pen on slate"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
};
