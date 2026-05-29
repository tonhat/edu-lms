import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { quizzes } from '../../data/quizzes';
import { courses } from '../../data/courses';
import { useAuth } from '../../context/AuthContext';

export default function QuizPage() {
  const { quizId } = useParams<{ quizId: string }>();
  const { submitQuiz, getCourseProgress } = useAuth();

  const quiz = quizzes.find((q) => q.id === quizId);
  const course = courses.find((c) => c.quizId === quizId);
  const prog = course ? getCourseProgress(course.id) : undefined;

  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);

  if (!quiz || !course) return <div className="text-center py-20 text-gray-500">Quiz not found.</div>;

  if (prog?.quizCompleted && !submitted) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
          <div className="text-5xl mb-4">🏆</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Quiz Already Completed</h1>
          <p className="text-gray-500 mb-2">You scored</p>
          <p className="text-5xl font-bold text-indigo-600 mb-6">{prog.quizScore}%</p>
          <div className="flex justify-center gap-3">
            <Link to={`/courses/${course.id}`} className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2.5 rounded-lg text-sm">Back to Course</Link>
            <button onClick={() => { setAnswers({}); setSubmitted(false); }}
              className="border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium px-6 py-2.5 rounded-lg text-sm">Retake Quiz</button>
          </div>
        </div>
      </div>
    );
  }

  const handleSubmit = () => {
    if (Object.keys(answers).length < quiz.questions.length) return;
    const correct = quiz.questions.filter((q) => answers[q.id] === q.correctOptionId).length;
    const pct = Math.round((correct / quiz.questions.length) * 100);
    setScore(pct);
    setSubmitted(true);
    submitQuiz(course.id, pct);
  };

  if (submitted) {
    const passed = score >= 70;
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8 text-center">
          <div className="text-5xl mb-4">{passed ? '🎉' : '📚'}</div>
          <h1 className="text-2xl font-bold text-gray-900 mb-1">{passed ? 'Great job!' : 'Keep studying!'}</h1>
          <p className="text-gray-500 mb-2">Your score on {quiz.title}</p>
          <p className={`text-5xl font-bold mb-2 ${passed ? 'text-green-600' : 'text-red-500'}`}>{score}%</p>
          <p className="text-sm text-gray-400 mb-8">
            {quiz.questions.filter((q) => answers[q.id] === q.correctOptionId).length} / {quiz.questions.length} correct · {passed ? 'Passed ✓' : 'Below 70% passing mark'}
          </p>
          <div className="text-left space-y-4 mb-8">
            {quiz.questions.map((q, idx) => {
              const correct = answers[q.id] === q.correctOptionId;
              return (
                <div key={q.id} className={`p-4 rounded-xl border ${correct ? 'border-green-100 bg-green-50' : 'border-red-100 bg-red-50'}`}>
                  <p className="font-medium text-gray-800 text-sm mb-2">{idx + 1}. {q.question}</p>
                  {q.options.map((opt) => {
                    const isChosen = answers[q.id] === opt.id;
                    const isCorrect = opt.id === q.correctOptionId;
                    return (
                      <div key={opt.id} className={`text-sm px-3 py-1.5 rounded-lg mb-1 ${isCorrect ? 'text-green-700 font-medium' : isChosen ? 'text-red-600' : 'text-gray-500'}`}>
                        {isCorrect ? '✓' : isChosen ? '✗' : '○'} {opt.text}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
          <div className="flex justify-center gap-3">
            <Link to={`/courses/${course.id}`} className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-6 py-2.5 rounded-lg text-sm">Back to Course</Link>
            <Link to="/" className="border border-gray-200 text-gray-600 hover:bg-gray-50 font-medium px-6 py-2.5 rounded-lg text-sm">Browse Courses</Link>
          </div>
        </div>
      </div>
    );
  }

  const answered = Object.keys(answers).length;

  return (
    <div className="max-w-2xl mx-auto">
      <Link to={`/courses/${course.id}`} className="text-sm text-indigo-600 hover:underline mb-6 inline-block">← Back to {course.title}</Link>
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-xl font-bold text-gray-900 mb-1">{quiz.title}</h1>
          <p className="text-sm text-gray-400">{quiz.questions.length} questions · {answered}/{quiz.questions.length} answered</p>
          <div className="mt-3 h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 rounded-full transition-all" style={{ width: `${(answered / quiz.questions.length) * 100}%` }} />
          </div>
        </div>
        <div className="p-6 space-y-6">
          {quiz.questions.map((q, idx) => (
            <div key={q.id}>
              <p className="font-medium text-gray-800 mb-3">{idx + 1}. {q.question}</p>
              <div className="space-y-2">
                {q.options.map((opt) => {
                  const selected = answers[q.id] === opt.id;
                  return (
                    <button key={opt.id} onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                      className={`w-full text-left px-4 py-3 rounded-xl border text-sm transition-all ${selected ? 'border-indigo-400 bg-indigo-50 text-indigo-700 font-medium' : 'border-gray-200 text-gray-700 hover:border-indigo-300 hover:bg-indigo-50/50'}`}>
                      <span className={`inline-flex items-center justify-center w-5 h-5 rounded-full mr-2 text-xs font-bold ${selected ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-gray-500'}`}>
                        {opt.id.toUpperCase()}
                      </span>
                      {opt.text}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="p-6 border-t border-gray-100">
          <button onClick={handleSubmit} disabled={answered < quiz.questions.length}
            className={`w-full font-semibold py-3 rounded-xl text-sm transition-colors ${answered < quiz.questions.length ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 text-white'}`}>
            {answered < quiz.questions.length ? `Answer ${quiz.questions.length - answered} more question${quiz.questions.length - answered > 1 ? 's' : ''}` : 'Submit Quiz'}
          </button>
        </div>
      </div>
    </div>
  );
}
