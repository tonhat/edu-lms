import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { courses } from '../../data/courses';

export default function DashboardPage() {
  const { user, progress } = useAuth();

  if (!user) return null;

  const enrolledCourses = courses.filter((c) => user.enrolledCourseIds.includes(c.id));
  const totalCompleted = progress.reduce((sum, p) => sum + p.completedLessonIds.length, 0);
  const totalLessons = enrolledCourses.reduce((sum, c) => sum + c.lessonCount, 0);
  const completedCourses = enrolledCourses.filter((c) => {
    const p = progress.find((pr) => pr.courseId === c.id);
    return p && p.completedLessonIds.length >= c.lessonCount;
  }).length;
  const avgScore = (() => {
    const scores = progress.filter((p) => p.quizCompleted && p.quizScore !== undefined).map((p) => p.quizScore!);
    return scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : null;
  })();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-1">My Dashboard</h1>
        <p className="text-gray-500">Welcome back, {user.name}!</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {[
          { label: 'Enrolled Courses', value: enrolledCourses.length, icon: '📚' },
          { label: 'Lessons Completed', value: `${totalCompleted} / ${totalLessons}`, icon: '✅' },
          { label: 'Courses Finished', value: completedCourses, icon: '🏆' },
          { label: 'Avg Quiz Score', value: avgScore !== null ? `${avgScore}%` : '—', icon: '📝' },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="text-2xl mb-2">{stat.icon}</div>
            <div className="text-2xl font-bold text-gray-900 mb-0.5">{stat.value}</div>
            <div className="text-xs text-gray-400">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Enrolled courses */}
      <h2 className="text-lg font-semibold text-gray-900 mb-4">My Courses</h2>
      {enrolledCourses.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl border border-gray-100">
          <p className="text-4xl mb-3">📖</p>
          <p className="text-gray-500 mb-4">You haven't enrolled in any courses yet.</p>
          <Link to="/" className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-lg text-sm transition-colors">
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {enrolledCourses.map((course) => {
            const prog = progress.find((p) => p.courseId === course.id);
            const completed = prog?.completedLessonIds.length ?? 0;
            const pct = Math.round((completed / course.lessonCount) * 100);
            return (
              <div key={course.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 flex gap-4 items-center">
                <img src={course.thumbnail} alt={course.title} className="w-16 h-16 object-cover rounded-lg flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                    <h3 className="font-semibold text-gray-900 text-sm truncate">{course.title}</h3>
                    <span className="text-xs text-gray-400 flex-shrink-0">{completed}/{course.lessonCount} lessons</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden mb-2">
                    <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${pct}%` }} />
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-xs text-gray-500">{pct}% complete</span>
                    {prog?.quizCompleted && (
                      <span className="text-xs text-green-600 font-medium">Quiz: {prog.quizScore}%</span>
                    )}
                  </div>
                </div>
                <Link to={`/courses/${course.id}`}
                  className="flex-shrink-0 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-medium px-4 py-2 rounded-lg text-sm transition-colors">
                  {pct === 100 ? 'Review' : 'Continue'}
                </Link>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
