'use client'

import { useMemo, useState } from 'react'
import {
  Users,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  Search,
  PlayCircle,
  SkipForward,
  CircleDashed,
  ChevronDown,
  ChevronUp,
  GraduationCap,
  Download,
  ShieldCheck
} from 'lucide-react'
import adminData from '@/data/admin-data.json'

// ─── Types ──────────────────────────────────────────────────────────────────
type VideoStatus = 'watched' | 'skipped' | 'not-started'

interface Assessment {
  submitted: boolean
  score: number | null
  attempts: number
  submittedOn: string | null
}

interface CourseProgress {
  courseId: string
  videoStatus: VideoStatus
  assessment: Assessment
}

interface Employee {
  id: string
  name: string
  email: string
  department: string
  role: string
  joinedOn: string
  progress: CourseProgress[]
}

interface Course {
  id: string
  name: string
  passingScore: number
}

const { courses, users } = adminData as { courses: Course[]; users: Employee[] }

// ─── Derived-level helper ───────────────────────────────────────────────────
// Level is derived from the score relative to the course's passing score —
// it is never stored, only computed, so the JSON stays the single source of truth.
function getLevel(score: number | null, passingScore: number) {
  if (score === null) return { label: 'Not Assessed', tone: 'muted' as const }
  if (score < passingScore) return { label: 'Beginner (Retake)', tone: 'red' as const }
  if (score < 90) return { label: 'Intermediate', tone: 'amber' as const }
  return { label: 'Advanced', tone: 'green' as const }
}

const toneClasses: Record<string, string> = {
  muted: 'bg-muted text-muted-foreground',
  red: 'bg-red-500/15 text-red-500',
  amber: 'bg-amber-500/15 text-amber-500',
  green: 'bg-green-500/15 text-green-600'
}

function VideoBadge({ status }: { status: VideoStatus }) {
  if (status === 'watched') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/15 text-green-600">
        <PlayCircle className="w-3.5 h-3.5" /> Watched
      </span>
    )
  }
  if (status === 'skipped') {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/15 text-amber-500">
        <SkipForward className="w-3.5 h-3.5" /> Skipped
      </span>
    )
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">
      <CircleDashed className="w-3.5 h-3.5" /> Not Started
    </span>
  )
}

function AssessmentBadge({ submitted }: { submitted: boolean }) {
  return submitted ? (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-accent/15 text-accent">
      <CheckCircle2 className="w-3.5 h-3.5" /> Submitted
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-red-500/15 text-red-500">
      <XCircle className="w-3.5 h-3.5" /> Not Submitted
    </span>
  )
}

// One flat row per user × course — this is what makes "who hasn't given the
// assessment yet, and at what level" answerable at a glance.
interface Row {
  user: Employee
  course: Course
  videoStatus: VideoStatus
  assessment: Assessment
}

function buildRows(): Row[] {
  const rows: Row[] = []
  for (const user of users) {
    for (const course of courses) {
      const p = user.progress.find(pr => pr.courseId === course.id)
      if (!p) continue
      rows.push({ user, course, videoStatus: p.videoStatus, assessment: p.assessment })
    }
  }
  return rows
}

export default function AdminPanel() {
  const allRows = useMemo(() => buildRows(), [])

  const [search, setSearch] = useState('')
  const [courseFilter, setCourseFilter] = useState<string>('all')
  const [statusFilter, setStatusFilter] = useState<'all' | 'submitted' | 'pending'>('all')
  const [expandedUser, setExpandedUser] = useState<string | null>(null)

  // ── Stats ─────────────────────────────────────────────────────────────
  const totalUsers = users.length
  const totalAssessmentsPossible = allRows.length
  const submittedCount = allRows.filter(r => r.assessment.submitted).length
  const pendingCount = totalAssessmentsPossible - submittedCount
  const avgScore = useMemo(() => {
    const scored = allRows.filter(r => r.assessment.score !== null)
    if (scored.length === 0) return 0
    return Math.round(scored.reduce((sum, r) => sum + (r.assessment.score ?? 0), 0) / scored.length)
  }, [allRows])

  const stats = [
    { label: 'Total Employees', value: totalUsers, icon: Users, gradient: 'from-blue-500 to-cyan-500' },
    { label: 'Assessments Submitted', value: submittedCount, icon: CheckCircle2, gradient: 'from-green-500 to-emerald-500' },
    { label: 'Pending Submissions', value: pendingCount, icon: Clock, gradient: 'from-amber-500 to-orange-500' },
    { label: 'Average Score', value: `${avgScore}%`, icon: GraduationCap, gradient: 'from-purple-500 to-pink-500' }
  ]

  // ── Filtering ─────────────────────────────────────────────────────────
  const filteredRows = allRows.filter(r => {
    const matchesSearch =
      r.user.name.toLowerCase().includes(search.toLowerCase()) ||
      r.user.email.toLowerCase().includes(search.toLowerCase())
    const matchesCourse = courseFilter === 'all' || r.course.id === courseFilter
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'submitted' && r.assessment.submitted) ||
      (statusFilter === 'pending' && !r.assessment.submitted)
    return matchesSearch && matchesCourse && matchesStatus
  })

  // Rows where the assessment simply hasn't shown up yet — the "missing data" list.
  const pendingRows = allRows.filter(r => !r.assessment.submitted)

  // ── CSV export (static data, client-side only) ───────────────────────
  const handleExport = () => {
    const header = ['Employee', 'Email', 'Department', 'Course', 'Video Status', 'Assessment Status', 'Score', 'Level']
    const lines = filteredRows.map(r => {
      const level = getLevel(r.assessment.score, r.course.passingScore)
      return [
        r.user.name,
        r.user.email,
        r.user.department,
        r.course.name,
        r.videoStatus,
        r.assessment.submitted ? 'Submitted' : 'Not Submitted',
        r.assessment.score ?? '',
        level.label
      ].join(',')
    })
    const csv = [header.join(','), ...lines].join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'assessment-report.csv'
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck className="w-6 h-6 text-accent" />
            <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
          </div>
          <p className="text-muted-foreground text-sm">
            Track who watched or skipped each course, who has submitted an assessment, and at what level.
          </p>
        </div>
        <button
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border text-sm font-medium text-foreground hover:bg-muted transition-colors self-start sm:self-auto"
        >
          <Download className="w-4 h-4" />
          Export CSV
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat, idx) => {
          const Icon = stat.icon
          return (
            <div key={idx} className="bg-card border border-border rounded-lg p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-2">{stat.label}</p>
                  <p className="text-3xl font-bold text-foreground">{stat.value}</p>
                </div>
                <div className={`w-11 h-11 rounded-lg bg-gradient-to-r ${stat.gradient} flex items-center justify-center`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      {/* Needs Attention — who hasn't submitted an assessment */}
      {pendingRows.length > 0 && (
        <div className="bg-card border border-amber-500/40 rounded-lg p-6 mb-8">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="w-5 h-5 text-amber-500" />
            <h2 className="text-lg font-bold text-foreground">Needs Attention — Assessment Not Submitted</h2>
            <span className="ml-auto text-xs font-medium text-muted-foreground">
              {pendingRows.length} of {totalAssessmentsPossible} course enrollments
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-muted-foreground border-b border-border">
                  <th className="py-2 pr-4 font-medium">Employee</th>
                  <th className="py-2 pr-4 font-medium">Department</th>
                  <th className="py-2 pr-4 font-medium">Course</th>
                  <th className="py-2 pr-4 font-medium">Video</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {pendingRows.map((r, idx) => (
                  <tr key={idx}>
                    <td className="py-2.5 pr-4 font-medium text-foreground">{r.user.name}</td>
                    <td className="py-2.5 pr-4 text-muted-foreground">{r.user.department}</td>
                    <td className="py-2.5 pr-4 text-foreground">{r.course.name}</td>
                    <td className="py-2.5 pr-4"><VideoBadge status={r.videoStatus} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-card border border-border rounded-lg p-4 mb-6 flex flex-col md:flex-row gap-3 md:items-center">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by name or email..."
            className="w-full pl-9 pr-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
          />
        </div>
        <select
          value={courseFilter}
          onChange={e => setCourseFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
        >
          <option value="all">All Courses</option>
          {courses.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value as 'all' | 'submitted' | 'pending')}
          className="px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-accent/50"
        >
          <option value="all">All Statuses</option>
          <option value="submitted">Submitted</option>
          <option value="pending">Pending</option>
        </select>
      </div>

      {/* Full table: every user × course row */}
      <div className="bg-card border border-border rounded-lg overflow-hidden mb-8">
        <div className="p-6 pb-0">
          <h2 className="text-lg font-bold text-foreground mb-1">All Course & Assessment Records</h2>
          <p className="text-xs text-muted-foreground mb-4">
            Showing {filteredRows.length} of {totalAssessmentsPossible} records
          </p>
        </div>
        <div className="overflow-x-auto px-6 pb-6">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-muted-foreground border-b border-border">
                <th className="py-2 pr-4 font-medium">Employee</th>
                <th className="py-2 pr-4 font-medium">Course</th>
                <th className="py-2 pr-4 font-medium">Video</th>
                <th className="py-2 pr-4 font-medium">Assessment</th>
                <th className="py-2 pr-4 font-medium">Score</th>
                <th className="py-2 pr-4 font-medium">Level</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filteredRows.map((r, idx) => {
                const level = getLevel(r.assessment.score, r.course.passingScore)
                return (
                  <tr key={idx} className="hover:bg-muted/50 transition-colors">
                    <td className="py-2.5 pr-4">
                      <p className="font-medium text-foreground">{r.user.name}</p>
                      <p className="text-xs text-muted-foreground">{r.user.department}</p>
                    </td>
                    <td className="py-2.5 pr-4 text-foreground">{r.course.name}</td>
                    <td className="py-2.5 pr-4"><VideoBadge status={r.videoStatus} /></td>
                    <td className="py-2.5 pr-4"><AssessmentBadge submitted={r.assessment.submitted} /></td>
                    <td className="py-2.5 pr-4 text-foreground font-medium">
                      {r.assessment.score !== null ? `${r.assessment.score}%` : '—'}
                    </td>
                    <td className="py-2.5 pr-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${toneClasses[level.tone]}`}>
                        {level.label}
                      </span>
                    </td>
                  </tr>
                )
              })}
              {filteredRows.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted-foreground">
                    No records match your filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Per-employee summary — expandable */}
      <div className="bg-card border border-border rounded-lg p-6">
        <h2 className="text-lg font-bold text-foreground mb-4">Employee Summary</h2>
        <div className="space-y-2">
          {users.map(user => {
            const rows = user.progress.map(p => {
              const course = courses.find(c => c.id === p.courseId)!
              return { course, ...p }
            })
            const submitted = rows.filter(r => r.assessment.submitted).length
            const passed = rows.filter(r => r.assessment.score !== null && r.assessment.score >= r.course.passingScore).length
            const isExpanded = expandedUser === user.id

            return (
              <div key={user.id} className="border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setExpandedUser(isExpanded ? null : user.id)}
                  className="w-full flex items-center justify-between gap-4 p-4 text-left hover:bg-muted/50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full bg-accent/15 text-accent flex items-center justify-center font-bold text-sm shrink-0">
                      {user.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-medium text-foreground text-sm">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.department} · {user.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-xs text-muted-foreground hidden sm:inline">
                      {submitted}/{courses.length} submitted · {passed}/{courses.length} passed
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="w-4 h-4 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-muted-foreground" />
                    )}
                  </div>
                </button>
                {isExpanded && (
                  <div className="border-t border-border divide-y divide-border">
                    {rows.map(r => {
                      const level = getLevel(r.assessment.score, r.course.passingScore)
                      return (
                        <div key={r.course.id} className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
                          <span className="text-sm text-foreground font-medium">{r.course.name}</span>
                          <div className="flex items-center gap-2 flex-wrap">
                            <VideoBadge status={r.videoStatus} />
                            <AssessmentBadge submitted={r.assessment.submitted} />
                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${toneClasses[level.tone]}`}>
                              {level.label}
                            </span>
                          </div>
                        </div>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
