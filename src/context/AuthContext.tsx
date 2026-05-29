import React, { createContext, useContext, useState, useEffect } from 'react';
import type { User, CourseProgress } from '../types';

interface AuthContextValue {
  user: User | null;
  progress: CourseProgress[];
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
  enrollCourse: (courseId: string) => void;
  completeLesson: (courseId: string, lessonId: string) => void;
  submitQuiz: (courseId: string, score: number) => void;
  isEnrolled: (courseId: string) => boolean;
  getCourseProgress: (courseId: string) => CourseProgress | undefined;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const STORAGE_KEY = 'edu_lms_user';
const PROGRESS_KEY = 'edu_lms_progress';

const MOCK_USERS: (User & { password: string })[] = [
  { id: 'u1', name: 'Alex Student', email: 'student@demo.com', password: 'demo1234', avatar: 'AS', enrolledCourseIds: ['c1', 'c3'] },
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  });

  const [progress, setProgress] = useState<CourseProgress[]>(() => {
    const stored = localStorage.getItem(PROGRESS_KEY);
    return stored ? JSON.parse(stored) : [
      { courseId: 'c1', enrolledAt: '2026-05-01', completedLessonIds: ['l1'], quizCompleted: false },
      { courseId: 'c3', enrolledAt: '2026-05-10', completedLessonIds: [], quizCompleted: false },
    ];
  });

  useEffect(() => {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  }, [user]);

  useEffect(() => {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  }, [progress]);

  const login = (email: string, password: string): boolean => {
    const found = MOCK_USERS.find((u) => u.email === email && u.password === password);
    if (!found) return false;
    const { password: _pw, ...userData } = found;
    void _pw;
    setUser(userData);
    return true;
  };

  const register = (name: string, email: string, password: string): boolean => {
    if (MOCK_USERS.find((u) => u.email === email)) return false;
    const newUser: User = { id: `u${Date.now()}`, name, email, avatar: name.slice(0, 2).toUpperCase(), enrolledCourseIds: [] };
    MOCK_USERS.push({ ...newUser, password });
    setUser(newUser);
    return true;
  };

  const logout = () => setUser(null);

  const enrollCourse = (courseId: string) => {
    if (!user) return;
    setUser((prev) => prev ? { ...prev, enrolledCourseIds: [...prev.enrolledCourseIds, courseId] } : prev);
    setProgress((prev) => [...prev, { courseId, enrolledAt: new Date().toISOString().split('T')[0], completedLessonIds: [], quizCompleted: false }]);
  };

  const completeLesson = (courseId: string, lessonId: string) => {
    setProgress((prev) => prev.map((p) =>
      p.courseId === courseId && !p.completedLessonIds.includes(lessonId)
        ? { ...p, completedLessonIds: [...p.completedLessonIds, lessonId] }
        : p
    ));
  };

  const submitQuiz = (courseId: string, score: number) => {
    setProgress((prev) => prev.map((p) =>
      p.courseId === courseId ? { ...p, quizCompleted: true, quizScore: score } : p
    ));
  };

  const isEnrolled = (courseId: string) => !!user?.enrolledCourseIds.includes(courseId);
  const getCourseProgress = (courseId: string) => progress.find((p) => p.courseId === courseId);

  return (
    <AuthContext.Provider value={{ user, progress, login, register, logout, enrollCourse, completeLesson, submitQuiz, isEnrolled, getCourseProgress }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
