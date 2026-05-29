import { useState } from 'react';
import { Link } from 'react-router-dom';
import { courses } from '../../data/courses';
import { useAuth } from '../../context/AuthContext';
import type { Course } from '../../types';

const CATEGORIES = ['All', ...Array.from(new Set(courses.map((c) => c.category)))];
const LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

const levelColors: Record<string, string> = {
  Beginner: 'bg-green-100 text-green-700',
  Intermediate: 'bg-yellow-100 text-yellow-700',
  Advanced: 'bg-red-100 text-red-700',
};

function CourseCard({ course }: { course: Course }) {
  const { isEnrolled, getCourseProgress } = useAuth();
  const enrolled = isEnrolled(course.id);
  const prog = getCourseProgress(course.id);
  const pct = prog ? Math.round((prog.completedLessonIds.length / course.lessonCount) * 100) : 0;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow flex flex-col">
      <img src={course.thumbnail} alt={course.title} className="w-full h-44 object-cover" />
      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center gap-2 mb-2">
          <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${levelColors[course.level]}`}>{course.level}</span>
          <span className="text-xs text-gray-400">{course.category}</span>
        </div>
        <h3 className="font-semibold text-gray-900 text-base mb-1 leading-snug">{course.title}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3">{course.description}</p>
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
          <span>👤 {course.instructor}</span>
          <span>⏱ {course.duration}</span>
        </div>
        <div className="flex items-center justify-between text-xs text-gray-400 mb-4">
          <span className="text-yellow-500 font-medium">★ {course.rating.toFixed(1)}</span>
          <span>{course.studentsCount.toLocaleString()} students</span>
        </div>
        {enrolled && (
          <div className="mb-3">
            <div className="flex justify-between text-xs text-gray-500 mb-1"><span>Progress</span><span>{pct}%</span></div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${pct}%` }} />
            </div>
          </div>
        )}
        <Link to={`/courses/${course.id}`}
          className={`mt-auto block text-center text-sm font-medium py-2.5 rounded-lg transition-colors ${enrolled ? 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100' : 'bg-indigo-600 text-white hover:bg-indigo-700'}`}>
          {enrolled ? 'Continue Learning' : 'View Course'}
        </Link>
      </div>
    </div>
  );
}

export default function CourseCatalogPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('All');

  const filtered = courses.filter((c) => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.instructor.toLowerCase().includes(search.toLowerCase());
    return matchSearch && (category === 'All' || c.category === category) && (level === 'All' || c.level === level);
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Course Catalog</h1>
        <p className="text-gray-500">Explore {courses.length} courses across multiple subjects</p>
      </div>
      <div className="flex flex-col sm:flex-row gap-3 mb-8">
        <input type="text" placeholder="Search courses or instructors..." value={search} onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
        <select value={category} onChange={(e) => setCategory(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
          {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
        </select>
        <select value={level} onChange={(e) => setLevel(e.target.value)}
          className="border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500">
          {LEVELS.map((l) => <option key={l}>{l}</option>)}
        </select>
      </div>
      <p className="text-sm text-gray-400 mb-4">{filtered.length} course{filtered.length !== 1 ? 's' : ''} found</p>
      {filtered.length === 0 ? (
        <div className="text-center py-20 text-gray-400">
          <p className="text-4xl mb-3">🔍</p>
          <p className="text-lg font-medium">No courses match your filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course) => <CourseCard key={course.id} course={course} />)}
        </div>
      )}
    </div>
  );
}
