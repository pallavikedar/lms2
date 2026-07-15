'use client'

import { useState, useRef } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowLeft, Check, Play, Lock, X, Trophy, SkipForward } from 'lucide-react'

interface CourseDetailProps {
  courseId: string
  isWatched: boolean
  onMarkWatched: () => void
  onStartQuiz: () => void
}

const courseData: Record<string, any> = {
  'safety-induction': {
    name: 'Safety Induction',
    description: 'Learn essential safety protocols and procedures in the workplace',
    instructor: 'Sarah Johnson',
    duration: '45 min',
    modules: ['Welcome & Overview', 'Safety Protocols', 'Emergency Procedures', 'Quiz'],
    content: 'This comprehensive course covers all essential workplace safety protocols...'
  },
  'loading-unloading': {
    name: 'Loading & Unloading',
    description: 'Master safe loading and unloading techniques',
    instructor: 'Mike Chen',
    duration: '60 min',
    modules: ['Basics', 'Heavy Equipment', 'Best Practices', 'Safety Checks', 'Quiz'],
    content: 'Learn the fundamentals of safe loading and unloading operations...'
  },
  'ppe': {
    name: 'Personal Protective Equipment',
    description: 'Complete guide to using PPE correctly',
    instructor: 'Emily Davis',
    duration: '30 min',
    modules: ['Introduction', 'Types of PPE', 'Proper Usage', 'Quiz'],
    content: 'Understand the importance and correct usage of personal protective equipment...'
  },
  'fire-safety': {
    name: 'Fire Safety',
    description: 'Fire prevention and emergency response',
    instructor: 'Robert Wilson',
    duration: '35 min',
    modules: ['Fire Prevention', 'Response Procedures', 'Emergency Exits', 'Quiz'],
    content: 'Learn critical fire safety procedures and prevention techniques...'
  }
}

// Time (in seconds) at which each module becomes active
const MODULE_TIMESTAMPS = [0, 20, 150]

export default function CourseDetail({
  courseId,
  isWatched,
  onMarkWatched,
  onStartQuiz
}: CourseDetailProps) {
  const course = courseData[courseId] || courseData['safety-induction']
  const contentModules: string[] = course.modules.filter((m: string) => m !== 'Quiz')

  const videoRef = useRef<HTMLVideoElement>(null)
  const [videoPlaying, setVideoPlaying] = useState(false)
  const [currentModuleIdx, setCurrentModuleIdx] = useState(0)
  const [completedModules, setCompletedModules] = useState<number[]>([])
  const [showPopup, setShowPopup] = useState(false)
  const [showSkipConfirm, setShowSkipConfirm] = useState(false)
  const [watched, setWatched] = useState(isWatched)
  const [skipped, setSkipped] = useState(false)

  // ─── Time-based module progression ───────────────────────────────────────
  const handleTimeUpdate = () => {
    const video = videoRef.current
    if (!video) return
    const t = video.currentTime

    let newIdx = 0
    for (let i = MODULE_TIMESTAMPS.length - 1; i >= 0; i--) {
      if (t >= MODULE_TIMESTAMPS[i]) { newIdx = i; break }
    }

    if (newIdx !== currentModuleIdx) {
      setCompletedModules(Array.from({ length: newIdx }, (_, i) => i))
      setCurrentModuleIdx(newIdx)
    }
  }

  // ─── Video ended ──────────────────────────────────────────────────────────
  const handleVideoEnd = () => {
    setVideoPlaying(false)
    setWatched(true)
    setSkipped(false)
    setCompletedModules(contentModules.map((_, i) => i))
    setCurrentModuleIdx(-1)
    onMarkWatched()
    setTimeout(() => setShowPopup(true), 600)
  }

  // ─── Play button overlay ──────────────────────────────────────────────────
  const handlePlayClick = () => {
    setVideoPlaying(true)
    videoRef.current?.play()
  }

  // ─── Skip video & go directly to quiz ────────────────────────────────────
  const handleSkipConfirmed = () => {
    setShowSkipConfirm(false)
    setSkipped(true)
    setWatched(true)
    setCompletedModules(contentModules.map((_, i) => i))
    setCurrentModuleIdx(-1)
    onMarkWatched()
    // Go straight to quiz
    onStartQuiz()
  }

  // ─── Helpers ──────────────────────────────────────────────────────────────
  const getModuleState = (idx: number) => {
    if (watched) return 'completed'
    if (completedModules.includes(idx)) return 'completed'
    if (idx === currentModuleIdx) return 'active'
    return 'idle'
  }

  const progressPct = watched
    ? 100
    : Math.round((completedModules.length / contentModules.length) * 66)

  return (
    <div className="p-8">

      {/* Back */}
      <button className="flex items-center gap-2 text-accent hover:text-accent/80 mb-6">
        <ArrowLeft className="w-4 h-4" />
        Back to Courses
      </button>

      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-foreground mb-2">{course.name}</h1>
        <p className="text-muted-foreground mb-4">{course.description}</p>
        <div className="flex gap-6 text-sm">
          <div>
            <span className="text-muted-foreground">Instructor: </span>
            <span className="text-foreground font-medium">{course.instructor}</span>
          </div>
          <div>
            <span className="text-muted-foreground">Duration: </span>
            <span className="text-foreground font-medium">{course.duration}</span>
          </div>
        </div>
      </div>

      {/* ── Quick Action Banner ──────────────────────────────────────────── */}
      {!watched && (
        <div className="bg-card border border-border rounded-xl p-4 mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-foreground text-sm">How would you like to proceed?</p>
            <p className="text-muted-foreground text-xs mt-0.5">
              Watch the full video for the best experience, or skip directly to the quiz.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2 border-accent text-accent hover:bg-accent/10"
              onClick={handlePlayClick}
            >
              <Play className="w-3.5 h-3.5" fill="currentColor" />
              Watch Video
            </Button>
            <Button
              size="sm"
              className="flex items-center gap-2 bg-accent hover:bg-accent/90 text-accent-foreground"
              onClick={() => setShowSkipConfirm(true)}
            >
              <SkipForward className="w-3.5 h-3.5" />
              Skip to Quiz
            </Button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* ── Main Content ────────────────────────────────────────────────── */}
        <div className="lg:col-span-2">

          {/* Video Player */}
          <div className="bg-card border border-border rounded-lg overflow-hidden mb-8">
            <div className="aspect-video bg-background flex items-center justify-center relative">

              {/* Overlay play button */}
              {!videoPlaying && (
                <div
                  className="absolute inset-0 z-10 bg-black/40 hover:bg-black/30 transition-colors flex items-center justify-center cursor-pointer"
                  onClick={handlePlayClick}
                >
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center shadow-lg">
                    <Play className="w-8 h-8 text-accent-foreground ml-1" fill="currentColor" />
                  </div>

                  <div className="absolute bottom-4 left-4 bg-black/60 backdrop-blur-sm text-white text-sm font-medium px-3 py-1 rounded-md">
                    {watched ? 'Completed' : contentModules[currentModuleIdx] ?? contentModules[0]}
                  </div>

                  {/* Skip button on video overlay */}
                  {!watched && (
                    <button
                      className="absolute bottom-4 right-4 bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-md flex items-center gap-1.5 hover:bg-black/80 transition-colors"
                      onClick={(e) => { e.stopPropagation(); setShowSkipConfirm(true) }}
                    >
                      <SkipForward className="w-3 h-3" />
                      Skip to Quiz
                    </button>
                  )}
                </div>
              )}

              {/* Live module label while playing */}
              {videoPlaying && !watched && (
                <>
                  <div className="absolute bottom-4 left-4 z-10 bg-black/60 backdrop-blur-sm text-white text-sm font-medium px-3 py-1 rounded-md pointer-events-none">
                    {contentModules[currentModuleIdx] ?? ''}
                  </div>
                  {/* Skip button while playing */}
                  <button
                    className="absolute bottom-4 right-16 z-10 bg-black/60 backdrop-blur-sm text-white text-xs font-medium px-3 py-1.5 rounded-md flex items-center gap-1.5 hover:bg-black/80 transition-colors"
                    onClick={() => setShowSkipConfirm(true)}
                  >
                    <SkipForward className="w-3 h-3" />
                    Skip to Quiz
                  </button>
                </>
              )}

              <video
                ref={videoRef}
                className="w-full h-full"
                controls={videoPlaying}
                onTimeUpdate={handleTimeUpdate}
                onEnded={handleVideoEnd}
                onPlay={() => setVideoPlaying(true)}
                onPause={() => setVideoPlaying(false)}
              >
                <source src="./video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>

          {/* Course Overview */}
          <div className="bg-card border border-border rounded-lg p-6 mb-8">
            <h2 className="text-xl font-bold text-foreground mb-4">Course Overview</h2>
            <p className="text-muted-foreground mb-6">{course.content}</p>
            <div className="space-y-2">
              <h3 className="font-semibold text-foreground mb-3">Key Topics Covered:</h3>
              <ul className="list-disc list-inside text-muted-foreground space-y-2">
                <li>Comprehensive safety guidelines and best practices</li>
                <li>Real-world scenarios and case studies</li>
                <li>Emergency procedures and response protocols</li>
                <li>Compliance and regulatory requirements</li>
              </ul>
            </div>
          </div>

          {/* Completion Banner */}
          {watched && (
            <div className="bg-accent/10 border border-accent rounded-lg p-6 flex items-center gap-3">
              <Check className="w-6 h-6 text-accent" />
              <div>
                <p className="font-semibold text-foreground">
                  {skipped ? 'Video Skipped' : 'Video Completed!'}
                </p>
                <p className="text-sm text-muted-foreground">
                  {skipped
                    ? 'You skipped the video — we recommend watching it for best results.'
                    : 'You can now proceed to the quiz assessment.'}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* ── Sidebar ─────────────────────────────────────────────────────── */}
        <div className="lg:col-span-1">

          {/* Course Modules */}
          <div className="bg-card border border-border rounded-lg p-6 mb-8">
            <h3 className="font-bold text-foreground mb-4">Course Modules</h3>
            <div className="space-y-2">
              {course.modules.map((module: string, idx: number) => {
                const isQuiz = module === 'Quiz'
                const contentIdx = isQuiz ? -1 : idx
                const state = isQuiz
                  ? (watched ? 'active' : 'locked')
                  : getModuleState(contentIdx)

                return (
                  <div
                    key={idx}
                    className={`p-3 rounded-lg flex items-center gap-3 transition-colors border ${
                      state === 'active'
                        ? 'border-accent bg-accent/5'
                        : state === 'completed'
                        ? 'border-green-500/40 bg-green-500/5'
                        : 'border-border bg-background'
                    }`}
                  >
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                        state === 'completed'
                          ? 'bg-green-500 text-white'
                          : state === 'active'
                          ? 'bg-accent text-accent-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {state === 'completed' ? (
                        <Check className="w-3 h-3" />
                      ) : isQuiz ? (
                        <Lock className="w-3 h-3" />
                      ) : (
                        idx + 1
                      )}
                    </div>
                    <span
                      className={`text-sm font-medium ${
                        state === 'active'
                          ? 'text-accent'
                          : state === 'completed'
                          ? 'text-green-500'
                          : 'text-foreground'
                      }`}
                    >
                      {module}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Assessment Card */}
          <div className="bg-accent/10 border border-accent rounded-lg p-6">
            <h3 className="font-bold text-foreground mb-3">Assessment</h3>
            <p className="text-sm text-muted-foreground mb-4">
              {watched
                ? 'Ready to take the quiz assessment.'
                : 'Watch the video or skip directly to the quiz.'}
            </p>
            <div className="flex flex-col gap-2">
              <Button
                onClick={() => watched ? setShowPopup(true) : undefined}
                disabled={!watched}
                className={`w-full ${!watched ? 'opacity-50 cursor-not-allowed' : 'bg-accent hover:bg-accent/90'}`}
              >
                {watched ? 'Take Quiz' : 'Complete Video First'}
              </Button>
              {!watched && (
                <Button
                  variant="outline"
                  className="w-full flex items-center gap-2 border-accent/50 text-accent hover:bg-accent/10"
                  onClick={() => setShowSkipConfirm(true)}
                >
                  <SkipForward className="w-3.5 h-3.5" />
                  Skip to Quiz
                </Button>
              )}
            </div>
          </div>

          {/* Course Info */}
          <div className="bg-card border border-border rounded-lg p-6 mt-8">
            <h3 className="font-bold text-foreground mb-4">Course Info</h3>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-muted-foreground mb-1">Status</p>
                <p className="text-foreground font-medium">
                  {watched
                    ? skipped ? 'Skipped to Quiz' : 'Completed'
                    : videoPlaying ? 'In Progress' : 'Not Started'}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Current Module</p>
                <p className="text-foreground font-medium">
                  {watched
                    ? 'All modules done'
                    : contentModules[currentModuleIdx] ?? contentModules[0]}
                </p>
              </div>
              <div>
                <p className="text-muted-foreground mb-1">Progress</p>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-accent h-2 rounded-full transition-all duration-500"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Skip Confirmation Modal ───────────────────────────────────────── */}
      {showSkipConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) setShowSkipConfirm(false) }}
        >
          <div className="bg-card border border-border rounded-2xl p-8 max-w-sm w-full mx-4 shadow-2xl animate-in zoom-in-95 duration-300">

            <button
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
              onClick={() => setShowSkipConfirm(false)}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex justify-center mb-5">
              <div className="w-16 h-16 rounded-full bg-yellow-500/15 border border-yellow-500/30 flex items-center justify-center">
                <SkipForward className="w-8 h-8 text-yellow-500" />
              </div>
            </div>

            <h2 className="text-xl font-bold text-foreground text-center mb-2">
              Skip the Video?
            </h2>
            <p className="text-muted-foreground text-center text-sm mb-6 leading-relaxed">
              We recommend watching <span className="text-foreground font-medium">{course.name}</span> before
              taking the quiz. Skipping may affect your score. Are you sure you want to proceed?
            </p>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowSkipConfirm(false)}
              >
                Watch Video
              </Button>
              <Button
                className="flex-1 bg-accent hover:bg-accent/90"
                onClick={handleSkipConfirmed}
              >
                Skip to Quiz →
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* ── Assessment Popup (after full video watch) ─────────────────────── */}
      {showPopup && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) setShowPopup(false) }}
        >
          <div className="bg-card border border-border rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl animate-in zoom-in-95 duration-300">

            <button
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
              onClick={() => setShowPopup(false)}
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex justify-center mb-5">
              <div className="w-20 h-20 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center">
                <Trophy className="w-10 h-10 text-accent" />
              </div>
            </div>

            <h2 className="text-2xl font-bold text-foreground text-center mb-2">
              Course Complete! 🎉
            </h2>
            <p className="text-muted-foreground text-center text-sm mb-6 leading-relaxed">
              You&apos;ve finished watching <span className="text-foreground font-medium">{course.name}</span>.
              You&apos;re now ready to test your knowledge with the assessment quiz.
            </p>

            <div className="grid grid-cols-2 gap-3 mb-6">
              <div className="bg-background border border-border rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-accent">{contentModules.length}</p>
                <p className="text-xs text-muted-foreground mt-1">Modules Watched</p>
              </div>
              <div className="bg-background border border-border rounded-xl p-4 text-center">
                <p className="text-2xl font-bold text-accent">{course.duration}</p>
                <p className="text-xs text-muted-foreground mt-1">Course Duration</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1"
                onClick={() => setShowPopup(false)}
              >
                Later
              </Button>
              <Button
                className="flex-1 bg-accent hover:bg-accent/90"
                onClick={() => { setShowPopup(false); onStartQuiz() }}
              >
                Start Quiz Now →
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}