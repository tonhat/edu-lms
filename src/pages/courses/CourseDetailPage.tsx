import { useParams, Link, useNavigate } from 'react-router-dom';
import { courses } from '../../data/courses';
import { lessons } from '../../data/lessons';
import { useAuth } from '../../context/AuthContext';

export default function CourseDetailPage() {
  const { courseId } = useParams<{ courseId: string }>();
  const { isEnrolled, enrollCourse, getCourseProgress, user } = useAuth();
  const navigate = useNavigate();

  const course = courses.find((c) => c.id === courseId);
  if (!course) return <div className="text-center py-20 text-gray-500">Course not found.</div>;

  const courseLessons = lessons.filter((l) => l.courseId === courseId).sort((a, b) => a.order - b.order);
  const enrolled = isEnrolled(course.id);
  const prog = getCourseProgress(course.id);
  const pct = prog ? Math.round((prog.completedLessonIds.length / course.lessonCount) * 100) : 0;

  const handleEnroll = () => {
    if (!user) { navigate('/login'); return; }
    enrollCourse(course.id);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Link to="/" className="text-sm text-indigo-600 hover:underline mb-6 inline-block">← Back to Catalog</Link>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        <img src={course.thumbnail} alt={course.title} className="w-full h-56 object-cover" />
        <div className="p-6">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-600">{course.category}</span>
            <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">{course.level}</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">{course.title}</h1>
          <p className="text-gray-500 mb-4">{course.description}</p>
          <div className="flex flex-wrap gap-4 text-sm text-gray-500 mb-4">
            <span>👤 {course.instructor}</span>
            <span>⏱ {course.duration}</span>
            <span>📖 {course.lessonCount} lessons</span>
            <span>★ {course.rating.toFixed(1)}</span>
            <span>🎓 {course.studentsCount.toLocaleString()} students</span>
          </div>

          {enrolled ? (
            <div>
              <div className="flex justify-between text-sm text-gray-600 mb-1">
                <span>Your progress</span><span className="font-medium">{pct}%</span>
              </div>
              <div className="h-2 bg-gray-100 rounded-full overflow-hidden mb-4">
                <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${pct}%` }} />
              </div>
              <div className="flex gap-3">
                {courseLessons.length > 0 && (
                  <Link to={`/courses/${course.id}/lessons/${courseLessons[0].id}`}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-5 py-2.5 rounded-lg text-sm transition-colors">
                    {pct === 0 ? 'Start Learning' : 'Continue Learning'}
                  </Link>
                )}
                {course.quizId && (
                  <Link to={`/quiz/${course.quizId}`}
                    className="border border-indigo-200 text-indigo-600 hover:bg-indigo-50 font-medium px-5 py-2.5 rounded-lg text-sm transition-colors">
                    {prog?.quizCompleted ? `Quiz Score: ${prog.quizScore}%` : 'Take Quiz'}
                  </Link>
                )}
              </div>
            </div>
          ) : (
            <button onClick={handleEnroll}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-6 py-2.5 rounded-lg text-sm transition-colors">
              Enroll for Free
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Course Content</h2>
        <div className="space-y-2">
          {courseLessons.map((lesson, idx) => {
            const completed = prog?.completedLessonIds.includes(lesson.id);
            return (
              <div key={lesson.id}
                className={`flex items-center gap-3 p-3 rounded-lg border transition-colors ${enrolled ? 'border-gray-100 hover:bg-gray-50 cursor-pointer' : 'border-gray-100 opacity-60'}`}
                onClick={() => enrolled && navigate(`/courses/${course.id}/lessons/${lesson.id}`)}>
                <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 ${completed ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}>
                  {completed ? '✓' : idx + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">{lesson.title}</p>
                </div>
                <span className="text-xs text-gray-400 flex-shrink-0">{lesson.duration}</span>
                {!enrolled && <span className="text-gray-300 text-xs">🔒</span>}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
