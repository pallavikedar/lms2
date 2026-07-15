import { Button } from '@/components/ui/button'
import { Clock, CheckCircle2, BookOpen, Eye } from 'lucide-react'

interface MyCoursesProps {
  onSelectCourse: (courseId: string) => void
  courseProgress: Record<string, {watched: boolean}>
  notice?: string
}

export default function MyCourses({ onSelectCourse, courseProgress, notice }: MyCoursesProps) {
  const courses = [
    {
      id: 'safety-induction',
      name: 'Safety Induction',
      description: 'Learn essential safety protocols and procedures in the workplace',
      duration: '45 min',
      status: 'in-progress',
      progress: 80,
      modules: 4,
      completedModules: 3,
      instructor: 'Sarah Johnson',
      image: '🛡️'
    },
    {
      id: 'loading-unloading',
      name: 'Loading & Unloading',
      description: 'Master safe loading and unloading techniques for cargo handling',
      duration: '60 min',
      status: 'in-progress',
      progress: 45,
      modules: 5,
      completedModules: 2,
      instructor: 'Mike Chen',
      image: '📦'
    },
    {
      id: 'ppe',
      name: 'Personal Protective Equipment',
      description: 'Complete guide to using PPE correctly and effectively',
      duration: '30 min',
      status: 'completed',
      progress: 100,
      modules: 3,
      completedModules: 3,
      instructor: 'Emily Davis',
      image: '👷'
    },
    {
      id: 'fire-safety',
      name: 'Fire Safety',
      description: 'Fire prevention and emergency response procedures',
      duration: '35 min',
      status: 'not-started',
      progress: 0,
      modules: 3,
      completedModules: 0,
      instructor: 'Robert Wilson',
      image: '🔥'
    }
  ]

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-foreground mb-2">My Courses</h1>
        <p className="text-muted-foreground">Manage and continue your learning journey</p>
      </div>

      {notice && (
        <div className="mb-8 px-4 py-3 rounded-lg bg-accent/10 border border-accent/30 text-sm text-foreground">
          {notice}
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-10">
        {['All', 'In Progress', 'Completed'].map(filter => (
          <button
            key={filter}
            className="px-4 py-2 rounded-lg text-sm font-medium transition-colors bg-background text-foreground border border-border hover:border-accent"
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {courses.map(course => (
          <div 
            key={course.id}
            className="bg-card border border-border rounded-lg overflow-hidden hover:border-accent transition-colors group"
          >
            {/* Course Header */}
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="text-4xl">{course.image}</div>
                {course.status === 'completed' && (
                  <CheckCircle2 className="w-6 h-6 text-accent" />
                )}
              </div>

              <h3 className="text-xl font-bold text-foreground mb-2">{course.name}</h3>
              <p className="text-sm text-muted-foreground mb-4">{course.description}</p>

              {/* Course Meta */}
              <div className="flex gap-4 mb-6">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  {course.duration}
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <BookOpen className="w-4 h-4" />
                  {course.completedModules}/{course.modules} modules
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between mb-2">
                  <span className="text-xs font-medium text-muted-foreground">Progress</span>
                  <span className="text-xs font-medium text-foreground">{course.progress}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className="bg-accent h-2 rounded-full transition-all" 
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
              </div>

              {/* Instructor */}
              <div className="mb-6 pb-6 border-b border-border">
                <p className="text-xs text-muted-foreground mb-1">Instructor</p>
                <p className="text-sm font-medium text-foreground">{course.instructor}</p>
              </div>

              {/* Action Button */}
              <Button 
                onClick={() => onSelectCourse(course.id)}
                className="w-full gap-2 bg-accent hover:bg-accent/90"
              >
                <Eye className="w-4 h-4" />
                {course.status === 'completed' ? 'Review Course' : 'Continue Learning'}
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
