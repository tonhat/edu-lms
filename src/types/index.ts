// ─── User ─────────────────────────────────────────────────────────────────────
export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  enrolledCourseIds: string[];
}

// ─── Course ───────────────────────────────────────────────────────────────────
export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  instructor: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  lessonCount: number;
  rating: number;
  studentsCount: number;
  lessonIds: string[];
  quizId?: string;
}

// ─── Lesson ───────────────────────────────────────────────────────────────────
export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: string;
  content: string;
  order: number;
}

// ─── Quiz ─────────────────────────────────────────────────────────────────────
export interface QuizOption {
  id: string;
  text: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: QuizOption[];
  correctOptionId: string;
}

export interface Quiz {
  id: string;
  courseId: string;
  title: string;
  questions: QuizQuestion[];
}

// ─── Progress ─────────────────────────────────────────────────────────────────
export interface CourseProgress {
  courseId: string;
  enrolledAt: string;
  completedLessonIds: string[];
  quizScore?: number;
  quizCompleted: boolean;
}
