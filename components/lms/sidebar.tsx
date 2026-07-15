import Image from 'next/image'
import { 
  LayoutDashboard, 
  BookOpen, 
  HelpCircle, 
  Settings,
  Brain,
  Menu,
  ShieldCheck
} from 'lucide-react'

interface SidebarProps {
  currentPage: string
  onNavigate: (page: string) => void
}

export default function Sidebar({ currentPage, onNavigate }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'my-courses', label: 'My Courses', icon: BookOpen },
    { id: 'quiz', label: 'Assessments', icon: Brain },
    { id: 'admin', label: 'Admin Panel', icon: ShieldCheck },
    { id: 'settings', label: 'Settings', icon: Settings },
    { id: 'help', label: 'Help', icon: HelpCircle },
  ]

  return (
    <aside className="w-64  border-r border-sidebar-border flex flex-col h-screen bg-[#ffffff]">
      {/* Logo */}
      <div className="p-6 border-b border-sidebar-border ">
        <div className="flex items-center gap-2 ">
          
          {/* <h1 className="text-xl font-bold text-sidebar-foreground">LMS</h1> */}
          <Image src="/logo.svg" alt="LMS Logo" width={120} height={80} className="w-auto h-8" priority />
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 ">
        {menuItems.map(item => {
          const Icon = item.icon
          const isActive = currentPage === item.id
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              }`}
            >
              <Icon className={`w-5 h-5  ${
                isActive
                  ? 'text-[#ffffff]'
                  : 'text-[#008d9b]'
              }`}/>
              <span className={`font-medium 
              ${
                isActive
                  ? 'text-[#ffffff]'
                  : 'text-[#008d9b]'
              }`} >{item.label}</span>
            </button>
          )
        })}
      </nav>

      {/* User Info */}
      <div className="p-4 border-t border-sidebar-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-sidebar-primary rounded-full flex items-center justify-center text-sidebar-primary-foreground font-bold">
            JD
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium  text-[#008d9b]
              ">John Doe</p>
            <p className="text-xs text-muted-foreground">Employee</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
