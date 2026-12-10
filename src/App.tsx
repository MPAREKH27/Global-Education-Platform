import { useEffect, useState } from 'react';
import {
  BillingCadence,
  CartItem,
  Course,
  IssuedCertificate,
  OrderReceipt,
  StudentState,
  SubscriptionPlan,
  ViewRoute
} from './types/education';
import { COURSES, INITIAL_STUDENT_STATE } from './data/courses';
import { Header } from './components/Header';
import { StorefrontView } from './components/StorefrontView';
import { CourseDetailModal } from './components/CourseDetailModal';
import { CoursePlayerView } from './components/CoursePlayerView';
import { StudentDashboardView } from './components/StudentDashboardView';
import { SubscriptionsView } from './components/SubscriptionsView';
import { CertificatesView } from './components/CertificatesView';
import { CertificateModal } from './components/CertificateModal';
import { CmsExportView } from './components/CmsExportView';
import { CartDrawer } from './components/CartDrawer';

const STORAGE_KEY = 'meridian_academy_student_v1';

function loadInitialStudent(): StudentState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_STUDENT_STATE;
    const parsed = JSON.parse(raw) as StudentState;
    if (!parsed || typeof parsed.studentName !== 'string') {
      return INITIAL_STUDENT_STATE;
    }
    return parsed;
  } catch {
    return INITIAL_STUDENT_STATE;
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewRoute>('courses');
  const [student, setStudent] = useState<StudentState>(loadInitialStudent);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedCourseModal, setSelectedCourseModal] = useState<Course | null>(null);
  const [activePlayerCourseId, setActivePlayerCourseId] = useState<string | null>(null);
  const [previewCertificate, setPreviewCertificate] = useState<IssuedCertificate | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(student));
    } catch {
      // Ignore storage quota errors in restricted frames
    }
  }, [student]);

  const handleAddCourseToBag = (course: Course) => {
    setCartItems((prev) => {
      if (prev.some((item) => item.courseId === course.id)) return prev;
      return [
        ...prev,
        {
          id: `cart-${course.id}`,
          type: 'course',
          title: course.title,
          subtitle: `${course.code} · ${course.discipline} · Lifetime Access`,
          priceUsd: course.priceUsd,
          courseId: course.id
        }
      ];
    });
    setIsCartOpen(true);
  };

  const handleSelectPlan = (plan: SubscriptionPlan, cadence: BillingCadence) => {
    if (plan.id === 'free') {
      setStudent((prev) => ({
        ...prev,
        activePlanId: 'free',
        activeCadence: cadence
      }));
      return;
    }

    const price = cadence === 'annual' ? plan.annualPriceUsd * 12 : plan.monthlyPriceUsd;
    const planItem: CartItem = {
      id: `cart-plan-${plan.id}-${cadence}`,
      type: 'subscription',
      title: `${plan.name} Membership`,
      subtitle:
        cadence === 'annual'
          ? `Annual billing ($${plan.annualPriceUsd}/mo billed yearly)`
          : `Monthly recurring subscription`,
      priceUsd: price,
      planId: plan.id,
      cadence
    };

    setCartItems((prev) => [
      ...prev.filter((item) => item.type !== 'subscription'),
      planItem
    ]);
    setIsCartOpen(true);
  };

  const handleCompleteCheckout = ({
    buyerName,
    buyerEmail,
    totalUsd
  }: {
    buyerName: string;
    buyerEmail: string;
    promoApplied: boolean;
    totalUsd: number;
  }): OrderReceipt => {
    const today = new Date().toISOString().slice(0, 10);
    const orderNum = `MA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const hasSub = cartItems.find((i) => i.type === 'subscription');

    const newReceipt: OrderReceipt = {
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      createdAt: today,
      itemsSummary: cartItems.map((i) => i.title).join(', '),
      totalUsd,
      billingType: hasSub
        ? hasSub.cadence === 'annual'
          ? 'Annual Subscription'
          : 'Monthly Subscription'
        : 'One-Time Enrollment',
      status: 'Confirmed'
    };

    setStudent((prev) => {
      const nextEnrollments = { ...prev.enrollments };
      let nextPlanId = prev.activePlanId;
      let nextCadence = prev.activeCadence;

      cartItems.forEach((item) => {
        if (item.type === 'course' && item.courseId && !nextEnrollments[item.courseId]) {
          nextEnrollments[item.courseId] = {
            courseId: item.courseId,
            enrolledAt: today,
            completedLessonIds: [],
            quizScores: {}
          };
        }
        if (item.type === 'subscription' && item.planId) {
          nextPlanId = item.planId;
          nextCadence = item.cadence ?? prev.activeCadence;
        }
      });

      const updatedCertificates = prev.certificates.map((cert) => ({
        ...cert,
        studentName: buyerName
      }));

      return {
        ...prev,
        studentName: buyerName,
        studentEmail: buyerEmail,
        activePlanId: nextPlanId,
        activeCadence: nextCadence,
        enrollments: nextEnrollments,
        certificates: updatedCertificates,
        orders: [newReceipt, ...prev.orders]
      };
    });

    setCartItems([]);
    return newReceipt;
  };

  const handleToggleLessonComplete = (
    courseId: string,
    lessonId: string,
    quizPassed?: boolean
  ) => {
    const course = COURSES.find((c) => c.id === courseId);
    if (!course) return;
    const totalLessons = course.modules.flatMap((m) => m.lessons);
    const today = new Date().toISOString().slice(0, 10);

    setStudent((prev) => {
      const existing = prev.enrollments[courseId] ?? {
        courseId,
        enrolledAt: today,
        completedLessonIds: [],
        quizScores: {}
      };

      const alreadyDone = existing.completedLessonIds.includes(lessonId);
      const nextCompleted =
        quizPassed === true
          ? alreadyDone
            ? existing.completedLessonIds
            : [...existing.completedLessonIds, lessonId]
          : alreadyDone
            ? existing.completedLessonIds.filter((id) => id !== lessonId)
            : [...existing.completedLessonIds, lessonId];

      const nextQuizScores =
        quizPassed !== undefined
          ? { ...existing.quizScores, [lessonId]: quizPassed }
          : existing.quizScores;

      const allComplete =
        totalLessons.length > 0 &&
        totalLessons.every((l) => nextCompleted.includes(l.id));

      let nextCertificates = prev.certificates;
      if (allComplete && !prev.certificates.some((c) => c.courseId === courseId)) {
        const serialSuffix = String(Math.floor(1000 + Math.random() * 8999));
        nextCertificates = [
          {
            id: `cert-${courseId}-${Date.now()}`,
            verificationCode: `MA-2026-${serialSuffix}`,
            courseId: course.id,
            courseTitle: course.title,
            discipline: course.discipline,
            studentName: prev.studentName,
            instructorName: course.instructorName,
            instructorRole: course.instructorRole,
            creditHours: course.creditHours,
            issuedAt: today
          },
          ...prev.certificates
        ];
      }

      return {
        ...prev,
        enrollments: {
          ...prev.enrollments,
          [courseId]: {
            ...existing,
            completedLessonIds: nextCompleted,
            quizScores: nextQuizScores,
            lastAccessedLessonId: lessonId
          }
        },
        certificates: nextCertificates
      };
    });
  };

  const handleUpdateProfile = (name: string, email: string, region: string) => {
    setStudent((prev) => ({
      ...prev,
      studentName: name,
      studentEmail: email,
      region,
      certificates: prev.certificates.map((c) => ({ ...c, studentName: name }))
    }));
  };

  const handleLaunchPlayer = (courseId: string) => {
    setActivePlayerCourseId(courseId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activePlayerCourse = activePlayerCourseId
    ? COURSES.find((c) => c.id === activePlayerCourseId) ?? null
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header
        activeView={activeView}
        onNavigate={(view) => {
          setActivePlayerCourseId(null);
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        cartCount={cartItems.length}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {activePlayerCourse ? (
          <CoursePlayerView
            course={activePlayerCourse}
            enrollment={student.enrollments[activePlayerCourse.id]}
            issuedCertificate={student.certificates.find(
              (c) => c.courseId === activePlayerCourse.id
            )}
            onBack={() => setActivePlayerCourseId(null)}
            onToggleLessonComplete={handleToggleLessonComplete}
            onViewCertificate={(cert) => setPreviewCertificate(cert)}
          />
        ) : (
          <>
            {activeView === 'courses' && (
              <StorefrontView
                courses={COURSES}
                enrollments={student.enrollments}
                activePlanId={student.activePlanId}
                onSelectCourse={(course) => setSelectedCourseModal(course)}
                onLaunchPlayer={handleLaunchPlayer}
                onAddCourseToBag={handleAddCourseToBag}
                onNavigate={(view) => {
                  setActiveView(view);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {activeView === 'dashboard' && (
              <StudentDashboardView
                courses={COURSES}
                student={student}
                onUpdateProfile={handleUpdateProfile}
                onLaunchPlayer={handleLaunchPlayer}
                onViewCertificate={(cert) => setPreviewCertificate(cert)}
                onNavigate={(view) => {
                  setActiveView(view);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {activeView === 'subscriptions' && (
              <SubscriptionsView
                activePlanId={student.activePlanId}
                activeCadence={student.activeCadence}
                onSelectPlan={handleSelectPlan}
              />
            )}

            {activeView === 'certificates' && (
              <CertificatesView
                certificates={student.certificates}
                onPreviewCertificate={(cert) => setPreviewCertificate(cert)}
                onNavigate={(view) => {
                  setActiveView(view);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {activeView === 'cms-export' && <CmsExportView />}
          </>
        )}
      </main>

      <footer className="bg-white border-t border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© 2026 Meridian Academy. Accredited Global Education Platform.</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => {
                setActivePlayerCourseId(null);
                setActiveView('courses');
              }}
              className="hover:text-slate-900 cursor-pointer"
            >
              Course Catalog
            </button>
            <button
              type="button"
              onClick={() => {
                setActivePlayerCourseId(null);
                setActiveView('certificates');
              }}
              className="hover:text-slate-900 cursor-pointer"
            >
              Verify Certificate
            </button>
            <button
              type="button"
              onClick={() => {
                setActivePlayerCourseId(null);
                setActiveView('cms-export');
              }}
              className="hover:text-slate-900 cursor-pointer"
            >
              Shopify &amp; WordPress Code
            </button>
          </div>
        </div>
      </footer>

      <CourseDetailModal
        course={selectedCourseModal}
        isEnrolled={
          selectedCourseModal ? Boolean(student.enrollments[selectedCourseModal.id]) : false
        }
        hasPlanAccess={student.activePlanId === 'pro' || student.activePlanId === 'team'}
        onClose={() => setSelectedCourseModal(null)}
        onAddCourseToBag={handleAddCourseToBag}
        onLaunchPlayer={handleLaunchPlayer}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        studentName={student.studentName}
        studentEmail={student.studentEmail}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={(id) =>
          setCartItems((prev) => prev.filter((item) => item.id !== id))
        }
        onCompleteCheckout={handleCompleteCheckout}
        onGoToDashboard={() => {
          setActivePlayerCourseId(null);
          setActiveView('dashboard');
        }}
      />

      <CertificateModal
        certificate={previewCertificate}
        onClose={() => setPreviewCertificate(null)}
      />
    </div>
  );
}
