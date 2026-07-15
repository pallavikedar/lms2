import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { CheckCircle2, Trophy, Target, Share2, ChevronDown, ChevronUp, CheckCircle, XCircle, MinusCircle } from 'lucide-react'

// ─── Types ────────────────────────────────────────────────────────────────────
export interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correctAnswer: number   // index into options[]
  selectedAnswer: number  // index into options[], -1 if not answered
}

interface ResultsProps {
  courseId: string
  score: number
  questions: QuizQuestion[]   // <-- pass quiz answers here
  onBackToCourse: () => void
}

// ─── Static course data ───────────────────────────────────────────────────────
const courseData: Record<string, any> = {
  'safety-induction': { name: 'Safety Induction', passingScore: 70 },
  'loading-unloading': { name: 'Loading & Unloading', passingScore: 70 },
  'ppe': { name: 'Personal Protective Equipment', passingScore: 70 },
  'fire-safety': { name: 'Fire Safety', passingScore: 70 }
}

// ─── Question Review Card ─────────────────────────────────────────────────────
function QuestionCard({ q, index }: { q: QuizQuestion; index: number }) {
  const [open, setOpen] = useState(false)
  const isCorrect = q.selectedAnswer === q.correctAnswer
  const isSkipped = q.selectedAnswer === -1

  const statusColor = isSkipped
    ? 'border-muted-foreground/30 bg-muted/10'
    : isCorrect
    ? 'border-green-500/40 bg-green-500/5'
    : 'border-red-500/40 bg-red-500/5'

  const StatusIcon = isSkipped
    ? MinusCircle
    : isCorrect
    ? CheckCircle
    : XCircle

  const iconColor = isSkipped
    ? 'text-muted-foreground'
    : isCorrect
    ? 'text-green-500'
    : 'text-red-500'

  const label = isSkipped ? 'Skipped' : isCorrect ? 'Correct' : 'Incorrect'

  return (
    <div className={`border rounded-xl overflow-hidden transition-all duration-200 ${statusColor}`}>
      {/* Header row — always visible */}
      <button
        className="w-full flex items-center gap-3 p-4 text-left"
        onClick={() => setOpen(o => !o)}
      >
        {/* Question number badge */}
        <span className="w-7 h-7 rounded-full bg-card border border-border flex items-center justify-center text-xs font-bold text-muted-foreground flex-shrink-0">
          {index + 1}
        </span>

        {/* Question text (truncated when collapsed) */}
        <span className={`flex-1 text-sm font-medium text-foreground ${!open ? 'line-clamp-1' : ''}`}>
          {q.question}
        </span>

        {/* Status badge */}
        <span className={`flex items-center gap-1 text-xs font-semibold flex-shrink-0 ${iconColor}`}>
          <StatusIcon className="w-4 h-4" />
          {label}
        </span>

        {/* Expand toggle */}
        <span className="text-muted-foreground ml-1 flex-shrink-0">
          {open ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </span>
      </button>

      {/* Expanded detail */}
      {open && (
        <div className="px-4 pb-4 space-y-2 border-t border-border/50 pt-3">
          {q.options.map((opt, i) => {
            const isSelected = i === q.selectedAnswer
            const isAnswer = i === q.correctAnswer

            let rowStyle = 'border-border/50 bg-background text-muted-foreground'
            let prefix = null

            if (isAnswer && isSelected) {
              // User picked the right answer
              rowStyle = 'border-green-500 bg-green-500/10 text-green-600'
              prefix = <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
            } else if (isAnswer && !isSelected) {
              // Correct answer user missed
              rowStyle = 'border-green-500/60 bg-green-500/5 text-green-600'
              prefix = <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
            } else if (isSelected && !isAnswer) {
              // Wrong selection
              rowStyle = 'border-red-500 bg-red-500/10 text-red-500'
              prefix = <XCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
            }

            return (
              <div
                key={i}
                className={`flex items-start gap-2 text-sm px-3 py-2 rounded-lg border ${rowStyle}`}
              >
                {prefix ?? <span className="w-4 h-4 flex-shrink-0" />}
                <span className="flex-1">{opt}</span>
                <span className="text-xs font-semibold flex-shrink-0 opacity-70">
                  {isSelected && isAnswer && 'Your answer ✓'}
                  {isSelected && !isAnswer && 'Your answer ✗'}
                  {!isSelected && isAnswer && 'Correct answer'}
                </span>
              </div>
            )
          })}

          {isSkipped && (
            <p className="text-xs text-muted-foreground italic pt-1">
              This question was not answered.
            </p>
          )}
        </div>
      )}
    </div>
  )
}

// ─── Main Results component ───────────────────────────────────────────────────
export default function Results({ courseId, score, questions = [], onBackToCourse }: ResultsProps) {
  const course = courseData[courseId] || courseData['safety-induction']
  const passed = score >= course.passingScore

  const performanceLevel =
    score >= 90 ? 'Excellent' :
    score >= 80 ? 'Good' :
    score >= 70 ? 'Satisfactory' :
    'Needs Improvement'

  const correct = questions.filter(q => q.selectedAnswer === q.correctAnswer).length
  const incorrect = questions.filter(q => q.selectedAnswer !== -1 && q.selectedAnswer !== q.correctAnswer).length
  const skipped = questions.filter(q => q.selectedAnswer === -1).length

  const [reviewOpen, setReviewOpen] = useState(false)

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-card p-8 flex items-center justify-center">
      <div className="w-full max-w-2xl">

        {/* ── Result Card ─────────────────────────────────────────────────── */}
        <div className="bg-card border border-border rounded-lg p-12 mb-8 text-center">
          {/* Icon */}
          <div className="flex justify-center mb-8">
            {passed ? (
              <div className="relative">
                <div className="absolute inset-0 bg-accent/20 rounded-full blur-xl" />
                <Trophy className="w-24 h-24 text-accent relative" />
              </div>
            ) : (
              <div className="relative">
                <div className="absolute inset-0 bg-muted rounded-full blur-xl" />
                <Target className="w-24 h-24 text-muted-foreground relative" />
              </div>
            )}
          </div>

          {/* Score */}
          <div className="mb-8">
            <h1 className="text-5xl font-bold text-foreground mb-3">{score}%</h1>
            <p className={`text-2xl font-bold ${passed ? 'text-accent' : 'text-muted-foreground'}`}>
              {passed ? 'PASSED ✓' : 'FAILED'}
            </p>
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-4">{course.name}</h2>

          {/* Performance */}
          <div className="mb-8 p-4 bg-background rounded-lg border border-border">
            <p className="text-sm text-muted-foreground mb-2">Performance Level</p>
            <p className="text-lg font-bold text-foreground">{performanceLevel}</p>
          </div>

          {/* Status */}
          <div className={`p-6 rounded-lg mb-8 ${passed ? 'bg-accent/10 border border-accent' : 'bg-muted/10 border border-muted'}`}>
            <div className="flex items-center justify-center gap-3 mb-2">
              {passed && <CheckCircle2 className="w-5 h-5 text-accent" />}
              <p className="font-semibold text-foreground">
                {passed
                  ? 'Congratulations! You have successfully completed this course.'
                  : `You need ${course.passingScore - score}% more to pass this course.`}
              </p>
            </div>
            <p className="text-sm text-muted-foreground">
              {passed
                ? 'Your certificate has been generated and is ready for download.'
                : 'Please review the course material and try again.'}
            </p>
          </div>
        </div>

        {/* ── Stats Grid ──────────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 gap-4 mb-8">
          <div className="bg-card border border-border rounded-lg p-6 text-center">
            <p className="text-sm text-muted-foreground mb-2">Passing Score</p>
            <p className="text-2xl font-bold text-foreground">{course.passingScore}%</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6 text-center">
            <p className="text-sm text-muted-foreground mb-2">Your Score</p>
            <p className="text-2xl font-bold text-accent">{score}%</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6 text-center">
            <p className="text-sm text-muted-foreground mb-2">Completion Date</p>
            <p className="text-2xl font-bold text-foreground">{new Date().toLocaleDateString()}</p>
          </div>
          <div className="bg-card border border-border rounded-lg p-6 text-center">
            <p className="text-sm text-muted-foreground mb-2">Certificate</p>
            <p className="text-2xl font-bold text-foreground">{passed ? '✓ Ready' : '—'}</p>
          </div>
        </div>

        {/* ── Answer Summary Bar ───────────────────────────────────────────── */}
        {questions.length > 0 && (
          <div className="bg-card border border-border rounded-xl p-5 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-foreground">Answer Summary</h3>
              <span className="text-xs text-muted-foreground">{questions.length} questions total</span>
            </div>

            {/* Segmented progress bar */}
            <div className="flex rounded-full overflow-hidden h-3 mb-4 gap-0.5">
              {questions.map((q, i) => {
                const isCorrectQ = q.selectedAnswer === q.correctAnswer
                const isSkippedQ = q.selectedAnswer === -1
                return (
                  <div
                    key={i}
                    className={`flex-1 ${
                      isSkippedQ ? 'bg-muted-foreground/30' : isCorrectQ ? 'bg-green-500' : 'bg-red-500'
                    }`}
                  />
                )
              })}
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3">
                <p className="text-2xl font-bold text-green-500">{correct}</p>
                <p className="text-xs text-muted-foreground mt-0.5">Correct</p>
              </div>
              <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                <p className="text-2xl font-bold text-red-500">{incorrect}</p>
                <p className="text-xs text-muted-foreground mt-0.5">Incorrect</p>
              </div>
              <div className="bg-muted/20 border border-border rounded-lg p-3">
                <p className="text-2xl font-bold text-muted-foreground">{skipped}</p>
                <p className="text-xs text-muted-foreground mt-0.5">Skipped</p>
              </div>
            </div>
          </div>
        )}

        {/* ── Question-by-question Review ──────────────────────────────────── */}
        {questions.length > 0 && (
          <div className="bg-card border border-border rounded-xl mb-8 overflow-hidden">
            <button
              className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/10 transition-colors"
              onClick={() => setReviewOpen(o => !o)}
            >
              <div>
                <h3 className="font-bold text-foreground">Question Review</h3>
                <p className="text-xs text-muted-foreground mt-0.5">
                  See which answers were right, wrong, or skipped
                </p>
              </div>
              <span className="text-muted-foreground">
                {reviewOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
              </span>
            </button>

            {reviewOpen && (
              <div className="px-5 pb-5 space-y-3 border-t border-border">
                <div className="pt-4 space-y-3">
                  {questions.map((q, i) => (
                    <QuestionCard key={q.id} q={q} index={i} />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── Actions ─────────────────────────────────────────────────────── */}
        <div className="flex gap-4">
          <Button
            onClick={onBackToCourse}
            variant="outline"
            className="flex-1"
          >
            Back to Courses
          </Button>
          <Button className="flex-1 gap-2 bg-accent hover:bg-accent/90">
            <Share2 className="w-4 h-4" />
            Share Certificate
          </Button>
        </div>

        {/* Tips for failed */}
        {!passed && (
          <div className="mt-8 bg-background border border-border rounded-lg p-6">
            <h3 className="font-bold text-foreground mb-3">Tips for Success</h3>
            <ul className="list-disc list-inside space-y-2 text-sm text-muted-foreground">
              <li>Review the course materials carefully before retaking the quiz</li>
              <li>Pay attention to key concepts and definitions</li>
              <li>Take notes during the video to help with retention</li>
              <li>Take the quiz when you feel confident about the material</li>
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}