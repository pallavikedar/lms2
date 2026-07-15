import { Button } from '@/components/ui/button'
import { ArrowRight, Users, BookOpen, Target } from 'lucide-react'

interface DashboardProps {
  onStartCourse: (courseId: string) => void
}

export default function Dashboard({ onStartCourse }: DashboardProps) {
  const stats = [
    { label: 'Courses in Progress', value: '3', icon: BookOpen, color: 'text-accent' },
    { label: 'Completion Rate', value: '75%', icon: Target, color: 'text-accent' },
    { label: 'Total Points', value: '2,450', icon: Users, color: 'text-accent' },
  ]

  const recentCourses = [
    { id: 'safety-induction', name: 'Safety Induction', progress: 80, status: 'In Progress' },
    { id: 'loading-unloading', name: 'Loading & Unloading', progress: 45, status: 'In Progress' },
    { id: 'ppe', name: 'Personal Protective Equipment', progress: 100, status: 'Completed' },
  ]

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-foreground mb-2">Welcome Back, John! 👋</h1>
        <p className="text-muted-foreground">Keep learning and stay up-to-date with mandatory training</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div key={idx} className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className={`${stat.color}`}>
                  <Icon className="w-8 h-8" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Recent Courses */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-bold text-foreground mb-6">Your Learning Path</h2>
        <div className="space-y-4">
          {recentCourses.map(course => (
            <div key={course.id} className="flex items-center justify-between p-4 bg-background rounded-lg hover:bg-muted transition-colors">
              <div className="flex-1">
                <h3 className="font-medium text-foreground mb-2">{course.name}</h3>
                <div className="flex items-center gap-4">
                  <div className="flex-1 bg-muted rounded-full h-2 max-w-xs">
                    <div 
                      className="bg-accent h-2 rounded-full transition-all" 
                      style={{ width: `${course.progress}%` }}
                    />
                  </div>
                  <span className="text-sm text-muted-foreground">{course.progress}%</span>
                </div>
              </div>
              <div className="ml-6 flex items-center gap-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  course.status === 'Completed' 
                    ? 'bg-accent/20 text-accent' 
                    : 'bg-accent/20 text-accent'
                }`}>
                  {course.status}
                </span>
                <Button 
                  onClick={() => onStartCourse(course.id)}
                  className="gap-2 bg-accent hover:bg-accent/90"
                >
                  {course.status === 'Completed' ? 'Review' : 'Continue'}
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upcoming Courses */}
      <div className="mt-10 bg-card border border-border rounded-lg p-6">
        <h2 className="text-xl font-bold text-foreground mb-6">Recommended for You</h2>
        <div className="flex gap-4">
          {[
            { name: 'Fire Safety', image: '🔥' },
            { name: 'Emergency Procedures', image: '⚠️' },
            { name: 'Health & Wellness', image: '💪' },
          ].map((course, idx) => (
            <div 
              key={idx}
              className="flex-1 bg-background rounded-lg p-4 text-center hover:border-accent border border-border transition-colors cursor-pointer"
            >
              <div className="text-3xl mb-2">{course.image}</div>
              <h3 className="text-sm font-medium text-foreground">{course.name}</h3>
              <Button 
                onClick={() => onStartCourse(`fire-safety-${idx}`)}
                variant="outline" 
                className="mt-3 w-full"
              >
                Start Learning
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
