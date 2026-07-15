import { HelpCircle, Mail, MessageCircle, BookOpen } from 'lucide-react'

const faqs = [
  {
    question: 'How do I mark a course as complete?',
    answer: 'Open the course from "My Courses", watch the video, then click "Mark as Watched" before taking the assessment quiz.'
  },
  {
    question: 'Can I retake a quiz?',
    answer: 'Yes. Go back to the course from "My Courses" and start the assessment again at any time.'
  },
  {
    question: 'Where can I see my past quiz scores?',
    answer: 'Your latest result for each course is shown right after you submit its quiz, and your overall progress is on the Dashboard.'
  },
  {
    question: 'Who can see my training progress?',
    answer: 'Your manager and the training admin can view your progress through the Admin Panel.'
  }
]

export default function Help() {
  return (
    <div className="p-8">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-foreground mb-2">Help &amp; Support</h1>
        <p className="text-muted-foreground">Answers to common questions, plus how to reach us</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-center gap-2 mb-6">
              <HelpCircle className="w-5 h-5 text-accent" />
              <h2 className="text-lg font-semibold text-foreground">Frequently Asked Questions</h2>
            </div>
            <div className="space-y-6">
              {faqs.map((faq, i) => (
                <div key={i} className={i > 0 ? 'pt-6 border-t border-border' : ''}>
                  <h3 className="font-medium text-foreground mb-1">{faq.question}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-card border border-border rounded-lg p-6">
            <h2 className="text-lg font-semibold text-foreground mb-4">Contact Support</h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Email</p>
                  <p className="text-sm text-muted-foreground">training-support@company.com</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MessageCircle className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Live Chat</p>
                  <p className="text-sm text-muted-foreground">Available weekdays, 9am–6pm</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-accent mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-foreground">Training Handbook</p>
                  <p className="text-sm text-muted-foreground">Ask your manager for the latest copy</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
