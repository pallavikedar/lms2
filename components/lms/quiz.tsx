'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react'

interface QuizQuestionResult {
  id: number
  question: string
  options: string[]
  correctAnswer: number
  selectedAnswer: number
}

interface QuizProps {
  courseId: string
  onSubmit: (courseId: string, score: number, questions: QuizQuestionResult[]) => void
}

const quizData: Record<string, any> = {
  'safety-induction': [
    {
      id: 1,
      question: 'What is the first step in any emergency procedure?',
      options: [
        'Assess your immediate safety',
        'Call for help',
        'Leave the building',
        'Check for hazards'
      ],
      correct: 0
    },
    {
      id: 2,
      question: 'When should you wear protective equipment?',
      options: [
        'Only when required',
        'At all times in hazardous areas',
        'When working alone',
        'Never, it\'s uncomfortable'
      ],
      correct: 1
    },
    {
      id: 3,
      question: 'What should you do if you witness an unsafe condition?',
      options: [
        'Ignore it if it\'s not affecting you',
        'Report it to your supervisor immediately',
        'Fix it yourself if you can',
        'Tell a coworker'
      ],
      correct: 1
    },
    {
      id: 4,
      question: 'How often should safety training be refreshed?',
      options: [
        'Every 5 years',
        'Annually',
        'Every 2 years',
        'Only once'
      ],
      correct: 1
    },
    {
      id: 5,
      question: 'What is the correct way to report a workplace incident?',
      options: [
        'Keep it quiet to avoid trouble',
        'Report to your manager and fill out incident report',
        'Only report if someone is injured',
        'Report to coworkers first'
      ],
      correct: 1
    }
  ],
  'loading-unloading': [
    {
      id: 1,
      question: 'What is the maximum safe lifting weight for an individual?',
      options: [
        '50 lbs',
        '25 lbs',
        '100 lbs',
        'As much as you can carry'
      ],
      correct: 1
    },
    {
      id: 2,
      question: 'Before loading, what should always be checked?',
      options: [
        'The weather',
        'Vehicle stability and cargo security',
        'Your schedule',
        'Nearby traffic'
      ],
      correct: 1
    },
    {
      id: 3,
      question: 'What technique should be used for heavy items?',
      options: [
        'Lift with your back',
        'Lift with legs bent and back straight',
        'Throw it up and catch it',
        'Drag it across the floor'
      ],
      correct: 1
    },
    {
      id: 4,
      question: 'How should cargo be secured on a vehicle?',
      options: [
        'Loosely, so it doesn\'t shift',
        'Tightly with proper restraints and securing mechanisms',
        'Just pile it up',
        'It doesn\'t matter as long as it fits'
      ],
      correct: 1
    },
    {
      id: 5,
      question: 'What should you do if cargo appears unstable?',
      options: [
        'Drive carefully and hope',
        'Stop immediately and adjust the load',
        'Continue and report later',
        'Ask someone else to check it'
      ],
      correct: 1
    }
  ],
  'ppe': [
    {
      id: 1,
      question: 'What does PPE stand for?',
      options: [
        'Personal Protective Equipment',
        'Personal Protection Effort',
        'Protective Personnel Equipment',
        'Professional Protective Equipment'
      ],
      correct: 0
    },
    {
      id: 2,
      question: 'When should hard hats be worn?',
      options: [
        'Only in construction zones',
        'Only if management requires it',
        'In all areas where head injuries are possible',
        'Never, they\'re uncomfortable'
      ],
      correct: 2
    },
    {
      id: 3,
      question: 'How should safety glasses be maintained?',
      options: [
        'Left in direct sunlight',
        'Cleaned regularly and checked for damage',
        'Stored in a pocket',
        'Shared with coworkers'
      ],
      correct: 1
    },
    {
      id: 4,
      question: 'What is the correct fit for safety footwear?',
      options: [
        'Loose and comfortable',
        'Tight enough to restrict circulation',
        'Snug with good arch support and closed toe',
        'Any shoe will work'
      ],
      correct: 2
    },
    {
      id: 5,
      question: 'How often should PPE be inspected?',
      options: [
        'Never',
        'Once a year',
        'Before each use and regularly',
        'Only when damaged'
      ],
      correct: 2
    }
  ],
  'fire-safety': [
    {
      id: 1,
      question: 'What does PASS stand for in fire extinguisher use?',
      options: [
        'Point, Approach, Squeeze, Spray',
        'Pull, Aim, Squeeze, Spray',
        'Prepare, Alert, Stop, Spray',
        'Pull, Approach, Set, Stop'
      ],
      correct: 1
    },
    {
      id: 2,
      question: 'In case of fire, what should you do first?',
      options: [
        'Try to extinguish it',
        'Evacuate and alert others',
        'Close all doors',
        'Save important documents'
      ],
      correct: 1
    },
    {
      id: 3,
      question: 'How should you exit a building if visibility is low?',
      options: [
        'Run as fast as possible',
        'Use the stairs and follow emergency exits',
        'Use elevators for speed',
        'Go to the roof'
      ],
      correct: 1
    },
    {
      id: 4,
      question: 'What is the purpose of fire drills?',
      options: [
        'To practice evacuation procedures',
        'To scare employees',
        'To waste time',
        'To test fire equipment only'
      ],
      correct: 0
    },
    {
      id: 5,
      question: 'If trapped in a building with smoke, what should you do?',
      options: [
        'Panic and run blindly',
        'Stay low and move toward exit while remaining calm',
        'Go to the window',
        'Wait for rescue in place'
      ],
      correct: 1
    }
  ]
}

export default function Quiz({ courseId, onSubmit }: QuizProps) {
  const questions = quizData[courseId] || quizData['safety-induction']
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})
  const [showResults, setShowResults] = useState(false)

  const handleAnswer = (optionIndex: number) => {
    setAnswers(prev => ({
      ...prev,
      [currentQuestion]: optionIndex
    }))
  }

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    }
  }

  const handlePrev = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const handleSubmit = () => {
    const score = questions.reduce((acc: number, q: any, idx: number) => {
      return acc + (answers[idx] === q.correct ? 1 : 0)
    }, 0)
    const percentage = Math.round((score / questions.length) * 100)
    const questionResults: QuizQuestionResult[] = questions.map((q: any, idx: number) => ({
      id: q.id,
      question: q.question,
      options: q.options,
      correctAnswer: q.correct,
      selectedAnswer: answers[idx] ?? -1,
    }))
    onSubmit(courseId, percentage, questionResults)
  }

  const isAnswered = answers[currentQuestion] !== undefined
  const question = questions[currentQuestion]
  const progressPercent = ((currentQuestion + 1) / questions.length) * 100

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-card p-8 flex items-center justify-center">
      <div className="w-full max-w-2xl">
        {/* Progress */}
        <div className="mb-8">
          <div className="flex justify-between mb-2">
            <span className="text-sm font-medium text-foreground">
              Question {currentQuestion + 1} of {questions.length}
            </span>
            <span className="text-sm font-medium text-muted-foreground">
              {progressPercent.toFixed(0)}%
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-accent h-2 rounded-full transition-all" 
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Question Card */}
        <div className="bg-card border border-border rounded-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-foreground mb-8">{question.question}</h2>

          {/* Options */}
          <div className="space-y-3">
            {question.options.map((option: string, idx: number) => (
              <button
                key={idx}
                onClick={() => handleAnswer(idx)}
                className={`w-full p-4 rounded-lg border-2 transition-all text-left font-medium ${
                  answers[currentQuestion] === idx
                    ? 'border-accent bg-accent/10 text-accent'
                    : 'border-border bg-background text-foreground hover:border-accent/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    answers[currentQuestion] === idx
                      ? 'border-accent bg-accent'
                      : 'border-border'
                  }`}>
                    {answers[currentQuestion] === idx && (
                      <CheckCircle2 className="w-4 h-4 text-accent-foreground" fill="currentColor" />
                    )}
                  </div>
                  {option}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex gap-4 items-center justify-between">
          <Button
            onClick={handlePrev}
            disabled={currentQuestion === 0}
            variant="outline"
            className="gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Previous
          </Button>

          <div className="flex gap-2">
            {questions.map((_: any, idx: number) => (
              <button
                key={idx}
                onClick={() => setCurrentQuestion(idx)}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  idx === currentQuestion
                    ? 'bg-accent text-accent-foreground'
                    : answers[idx] !== undefined
                    ? 'bg-accent/30 text-accent'
                    : 'bg-muted text-muted-foreground'
                }`}
              >
                {idx + 1}
              </button>
            ))}
          </div>

          {currentQuestion === questions.length - 1 ? (
            <Button
              onClick={handleSubmit}
              disabled={Object.keys(answers).length !== questions.length}
              className="gap-2 bg-accent hover:bg-accent/90"
            >
              Submit Quiz
              <ChevronRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button
              onClick={handleNext}
              className="gap-2 bg-accent hover:bg-accent/90"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
