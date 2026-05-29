import { useParams, Link, useNavigate } from 'react-router-dom';
import { lessons } from '../../data/lessons';
import { courses } from '../../data/courses';
import { useAuth } from '../../context/AuthContext';

export default function LessonViewerPage() {
  const { courseId, lessonId } = useParams<{ courseId: string; lessonId: string }>();
  const { completeLesson, getCourseProgress } = useAuth();
  const navigate = useNavigate();

  const course = courses.find((c) => c.id === courseId);
  const courseLessons = lessons.filter((l) => l.courseId === courseId).sort((a, b) => a.order - b.order);
  const lesson = courseLessons.find((l) => l.id === lessonId);
  const prog = getCourseProgress(courseId ?? '');

  if (!course || !lesson) return <div className="text-center py-20 text-gray-500">Lesson not found.</div>;

  const currentIndex = courseLessons.findIndex((l) => l.id === lessonId);
  const prevLesson = currentIndex > 0 ? courseLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < courseLessons.length - 1 ? courseLessons[currentIndex + 1] : null;
  const isCompleted = prog?.completedLessonIds.includes(lessonId ?? '');

  const handleComplete = () => {
    if (!isCompleted && courseId && lessonId) completeLesson(courseId, lessonId);
    if (nextLesson) navigate(`/courses/${courseId}/lessons/${nextLesson.id}`);
    else navigate(`/courses/${courseId}`);
  };

  return (
    <div className="max-w-5xl mx-auto flex gap-6">
      <aside className="hidden lg:block w-72 flex-shrink-0">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm sticky top-24">
          <div className="p-4 border-b border-gray-100">
            <Link to={`/courses/${courseId}`} className="text-xs text-indigo-600 hover:underline">← {course.title}</Link>
          </div>
          <div className="p-2">
            {courseLessons.map((l, idx) => {
              const done = prog?.completedLessonIds.includes(l.id);
              const active = l.id === lessonId;
              return (
                <Link key={l.id} to={`/courses/${courseId}/lessons/${l.id}`}
                  className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm transition-colors ${active ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-600 hover:bg-gray-50'}`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${done ? 'bg-green-500 text-white' : active ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-500'}`}>
                    {done ? '✓' : idx + 1}
                  </span>
                  <span className="truncate">{l.title}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-gray-100">
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div>
                <p className="text-xs text-gray-400 mb-1">Lesson {currentIndex + 1} of {courseLessons.length}</p>
                <h1 className="text-xl font-bold text-gray-900">{lesson.title}</h1>
              </div>
              <span className="text-sm text-gray-400 bg-gray-50 px-3 py-1.5 rounded-lg">⏱ {lesson.duration}</span>
            </div>
            <div className="mt-4 h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full transition-all"
                style={{ width: `${prog ? Math.round((prog.completedLessonIds.length / course.lessonCount) * 100) : 0}%` }} />
            </div>
          </div>

          <div className="prose max-w-none p-6 text-gray-700 leading-relaxed"
            dangerouslySetInnerHTML={{ __html: lesson.content }} />

          <div className="p-6 border-t border-gray-100 flex items-center justify-between gap-3 flex-wrap">
            <div>
              {prevLesson && (
                <Link to={`/courses/${courseId}/lessons/${prevLesson.id}`}
                  className="text-sm text-gray-500 hover:text-indigo-600">← Previous</Link>
              )}
            </div>
            <button onClick={handleComplete}
              className={`font-medium px-6 py-2.5 rounded-lg text-sm transition-colors ${isCompleted ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}`}>
              {isCompleted
                ? nextLesson ? '✓ Next Lesson →' : '✓ Finish Course'
                : nextLesson ? 'Mark Complete & Next →' : 'Mark Complete & Finish'}
            </button>
          </div>
        </div>

        {!nextLesson && course.quizId && (
          <div className="mt-4 bg-indigo-50 border border-indigo-100 rounded-xl p-5 text-center">
            <p className="text-indigo-800 font-medium mb-3">You've reached the end! Test your knowledge.</p>
            <Link to={`/quiz/${course.quizId}`}
              className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2.5 rounded-lg text-sm transition-colors">
              Take the Quiz
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
