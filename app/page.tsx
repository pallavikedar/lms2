'use client'

import { useState } from 'react'
import Sidebar from '@/components/lms/sidebar'
import Dashboard from '@/components/lms/dashboard'
import MyCourses from '@/components/lms/my-courses'
import CourseDetail from '@/components/lms/course-detail'
import Quiz from '@/components/lms/quiz'
import Results, { type QuizQuestion } from '@/components/lms/results'
import Settings from '@/components/lms/settings'
import Help from '@/components/lms/help'
import AdminPanel from '@/components/lms/admin-panel'

export default function Home() {
  const [currentPage, setCurrentPage] = useState('dashboard')
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null)
  const [courseProgress, setCourseProgress] = useState<Record<string, {watched: boolean}>>({})
  const [quizResults, setQuizResults] = useState<Record<string, number>>({})
  const [quizQuestions, setQuizQuestions] = useState<Record<string, QuizQuestion[]>>({})

  const handleCourseSelect = (courseId: string) => {
    setSelectedCourse(courseId)
    setCurrentPage('course-detail')
  }

  const handleMarkWatched = (courseId: string) => {
    setCourseProgress(prev => ({
      ...prev,
      [courseId]: { watched: true }
    }))
  }

  const handleQuizSubmit = (courseId: string, score: number, questions: QuizQuestion[]) => {
    setQuizResults(prev => ({
      ...prev,
      [courseId]: score
    }))
    setQuizQuestions(prev => ({
      ...prev,
      [courseId]: questions
    }))
    setCurrentPage('results')
  }

  const handleNavigate = (page: string) => {
    setCurrentPage(page)
    setSelectedCourse(null)
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-1 overflow-auto">
        {currentPage === 'dashboard' && <Dashboard onStartCourse={handleCourseSelect} />}
        {currentPage === 'my-courses' && <MyCourses onSelectCourse={handleCourseSelect} courseProgress={courseProgress} />}
        {currentPage === 'course-detail' && (
          selectedCourse ? (
            <CourseDetail 
              courseId={selectedCourse}
              isWatched={courseProgress[selectedCourse]?.watched || false}
              onMarkWatched={() => handleMarkWatched(selectedCourse)}
              onStartQuiz={() => setCurrentPage('quiz')}
            />
          ) : (
            <MyCourses onSelectCourse={handleCourseSelect} courseProgress={courseProgress} notice="Pick a course below to view its details." />
          )
        )}
        {currentPage === 'quiz' && (
          selectedCourse ? (
            <Quiz courseId={selectedCourse} onSubmit={handleQuizSubmit} />
          ) : (
            <MyCourses onSelectCourse={handleCourseSelect} courseProgress={courseProgress} notice="Pick a course below to start its assessment." />
          )
        )}
        {currentPage === 'results' && (
          selectedCourse ? (
            <Results 
              courseId={selectedCourse}
              score={quizResults[selectedCourse] || 0}
              questions={quizQuestions[selectedCourse] || []}
              onBackToCourse={() => setCurrentPage('my-courses')}
            />
          ) : (
            <MyCourses onSelectCourse={handleCourseSelect} courseProgress={courseProgress} notice="Complete a course assessment to see results here." />
          )
        )}
        {currentPage === 'settings' && <Settings />}
        {currentPage === 'help' && <Help />}
        {currentPage === 'admin' && <AdminPanel />}
      </main>
    </div>
  )
}
