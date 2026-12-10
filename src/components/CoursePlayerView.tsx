import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Award,
  CheckCircle2,
  Circle,
  Pause,
  Play,
  RotateCcw
} from 'lucide-react';
import {
  Course,
  CourseEnrollment,
  IssuedCertificate
} from '../types/education';

interface CoursePlayerViewProps {
  course: Course;
  enrollment?: CourseEnrollment;
  issuedCertificate?: IssuedCertificate;
  onBack: () => void;
  onToggleLessonComplete: (courseId: string, lessonId: string, quizPassed?: boolean) => void;
  onViewCertificate: (certificate: IssuedCertificate) => void;
}

export const CoursePlayerView: React.FC<CoursePlayerViewProps> = ({
  course,
  enrollment,
  issuedCertificate,
  onBack,
  onToggleLessonComplete,
  onViewCertificate
}) => {
  const allLessons = useMemo(
    () => course.modules.flatMap((m) => m.lessons),
    [course.modules]
  );

  const initialLessonId =
    enrollment?.lastAccessedLessonId &&
    allLessons.some((l) => l.id === enrollment.lastAccessedLessonId)
      ? enrollment.lastAccessedLessonId
      : allLessons[0]?.id;

  const [activeLessonId, setActiveLessonId] = useState<string>(initialLessonId);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSeconds, setPlaybackSeconds] = useState(0);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const activeLesson = useMemo(
    () => allLessons.find((l) => l.id === activeLessonId) ?? allLessons[0],
    [allLessons, activeLessonId]
  );

  const totalDurationSeconds = (activeLesson?.durationMinutes ?? 20) * 60;

  useEffect(() => {
    setIsPlaying(false);
    setPlaybackSeconds(0);
    setSelectedQuizOption(null);
    setQuizSubmitted(false);
  }, [activeLessonId]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setPlaybackSeconds((prev) => {
        if (prev + 12 >= totalDurationSeconds) {
          setIsPlaying(false);
          return totalDurationSeconds;
        }
        return prev + 12;
      });
    }, 500);
    return () => window.clearInterval(timer);
  }, [isPlaying, totalDurationSeconds]);

  const completedIds = enrollment?.completedLessonIds ?? [];
  const completedCount = allLessons.filter((l) => completedIds.includes(l.id)).length;
  const progressPercent = allLessons.length
    ? Math.round((completedCount / allLessons.length) * 100)
    : 0;

  const isCurrentLessonDone = activeLesson ? completedIds.includes(activeLesson.id) : false;

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${String(mins).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
  };

  const handleSubmitQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedQuizOption === null || !activeLesson) return;
    setQuizSubmitted(true);
    const passed = selectedQuizOption === activeLesson.quiz.correctIndex;
    if (passed && !isCurrentLessonDone) {
      onToggleLessonComplete(course.id, activeLesson.id, true);
    }
  };

  if (!activeLesson) return null;

  const isQuizCorrect =
    quizSubmitted && selectedQuizOption === activeLesson.quiz.correctIndex;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            Back
          </button>
          <div>
            <p className="text-xs text-slate-500 font-medium tabular-nums">
              {course.code} · {course.discipline}
            </p>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              {course.title}
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right">
            <p className="text-xs text-slate-500">Course Mastery</p>
            <p className="font-mono text-sm font-semibold text-slate-900 tabular-nums">
              {completedCount} / {allLessons.length} Lessons ({progressPercent}%)
            </p>
          </div>
          {issuedCertificate && (
            <button
              type="button"
              onClick={() => onViewCertificate(issuedCertificate)}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-emerald-700 rounded-lg hover:bg-emerald-800 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Award className="w-4 h-4" aria-hidden="true" />
              View Certificate
            </button>
          )}
        </div>
      </div>

      {/* Two-Zone Classroom Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Zone (65%): Lecture Stage + Comprehension Quiz */}
        <div className="lg:col-span-8 space-y-6">
          {/* Interactive Lecture Stage */}
          <div className="bg-slate-900 text-white rounded-xl overflow-hidden border border-slate-800">
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between gap-4 text-xs text-slate-400">
                <span className="font-mono uppercase tracking-wider">
                  Interactive Seminar Stage
                </span>
                <span className="font-mono tabular-nums">
                  {formatTime(playbackSeconds)} / {formatTime(totalDurationSeconds)}
                </span>
              </div>

              <div className="space-y-3 py-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {activeLesson.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                  {activeLesson.summary}
                </p>
              </div>

              <div className="space-y-3">
                <input
                  type="range"
                  min={0}
                  max={totalDurationSeconds}
                  value={playbackSeconds}
                  onChange={(e) => setPlaybackSeconds(Number(e.target.value))}
                  aria-label="Lecture progress scrubber"
                  className="w-full accent-blue-500 cursor-pointer"
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setIsPlaying((p) => !p)}
                      className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-900 bg-white rounded-lg hover:bg-slate-100 cursor-pointer"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                          Pause Lecture
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" aria-hidden="true" />
                          Play Lecture
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setPlaybackSeconds(0);
                      }}
                      aria-label="Restart lecture"
                      className="p-2 text-slate-300 hover:text-white bg-slate-800 rounded-lg cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleLessonComplete(course.id, activeLesson.id)}
                    className={`inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
                      isCurrentLessonDone
                        ? 'bg-emerald-700 text-white hover:bg-emerald-800'
                        : 'bg-blue-700 text-white hover:bg-blue-800'
                    }`}
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    {isCurrentLessonDone ? 'Lesson Completed' : 'Mark Lesson Complete'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Reading Brief & Key Takeaways */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
            <div className="space-y-2">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Faculty Seminar Brief
              </h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {activeLesson.readingExcerpt}
              </p>
            </div>

            <div className="pt-5 border-t border-slate-200 space-y-3">
              <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                Core Principles
              </h4>
              <ul className="space-y-2">
                {activeLesson.keyTakeaways.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <span className="font-mono text-blue-700 font-semibold">—</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Interactive Comprehension Check */}
          <div className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-5">
            <div>
              <p className="text-xs font-semibold text-blue-700">Knowledge Check</p>
              <h3 className="font-display text-lg font-semibold text-slate-900 mt-1">
                {activeLesson.quiz.prompt}
              </h3>
            </div>

            <form onSubmit={handleSubmitQuiz} className="space-y-3">
              {activeLesson.quiz.options.map((option, idx) => {
                const selected = selectedQuizOption === idx;
                return (
                  <label
                    key={option}
                    className={`flex items-start gap-3 p-4 rounded-lg border text-sm cursor-pointer transition-colors ${
                      selected
                        ? 'border-blue-700 bg-blue-50/50 text-slate-900'
                        : 'border-slate-200 hover:bg-slate-50 text-slate-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name={`quiz-${activeLesson.id}`}
                      checked={selected}
                      onChange={() => {
                        setSelectedQuizOption(idx);
                        setQuizSubmitted(false);
                      }}
                      className="mt-1 accent-blue-700"
                    />
                    <span>{option}</span>
                  </label>
                );
              })}

              <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={selectedQuizOption === null}
                  className="px-5 py-2.5 text-xs font-semibold text-white bg-slate-900 rounded-lg hover:bg-slate-800 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  Check Answer
                </button>

                {quizSubmitted && (
                  <p
                    className={`text-xs font-medium ${
                      isQuizCorrect ? 'text-emerald-700' : 'text-red-700'
                    }`}
                  >
                    {isQuizCorrect
                      ? `Correct — ${activeLesson.quiz.explanation}`
                      : `Not quite. Review the seminar brief and try another choice.`}
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>

        {/* Right Zone (35%): Curriculum Progress Rail */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="p-5 border-b border-slate-200 space-y-3">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <span>Curriculum Progress</span>
              <span className="font-mono tabular-nums">{progressPercent}%</span>
            </div>
            <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-700 transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <p className="text-xs text-slate-500">
              Complete all {allLessons.length} lessons to unlock your verifiable certificate.
            </p>
          </div>

          <div className="divide-y divide-slate-200">
            {course.modules.map((mod) => (
              <div key={mod.id} className="p-5 space-y-3">
                <h3 className="text-xs font-semibold text-slate-900">{mod.title}</h3>
                <div className="space-y-1.5">
                  {mod.lessons.map((lesson) => {
                    const isDone = completedIds.includes(lesson.id);
                    const isActive = lesson.id === activeLesson.id;
                    return (
                      <button
                        key={lesson.id}
                        type="button"
                        onClick={() => setActiveLessonId(lesson.id)}
                        className={`w-full text-left px-3 py-2.5 rounded-lg flex items-start justify-between gap-3 text-xs transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-blue-50 text-blue-900 font-semibold'
                            : 'text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          {isDone ? (
                            <CheckCircle2
                              className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          ) : (
                            <Circle
                              className="w-4 h-4 text-slate-300 shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                          )}
                          <span>{lesson.title}</span>
                        </div>
                        <span className="font-mono text-slate-400 shrink-0 tabular-nums">
                          {lesson.durationMinutes}m
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};
