import React, { useState } from 'react'
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom'
import { useAppSelector, useAppDispatch } from '@/store/hooks'
import { logout } from '@/store/userSlice'
import { cn } from '@/utils/cn'
import { 
  Home, 
  User, 
  Users, 
  BarChart, 
  Activity, 
  Share2, 
  MessageSquare, 
  HelpCircle, 
  MoreHorizontal, 
  AlertTriangle,
  LogOut,
  Edit,
  ChevronDown,
  ChevronRight,
  Menu
} from 'lucide-react'

const Layout: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const dispatch = useAppDispatch()
  
  // Get user info from Redux store
  const { userInfo } = useAppSelector(state => state.user)
  
  const loginName = userInfo?.name || '用户'
  const userId = userInfo?.userId ? Number(userInfo.userId) : null
  
  // State for submenus
  const [openSubmenus, setOpenSubmenus] = useState<Record<string, boolean>>({
    voluntManage: true, // Default open for better discovery
    activeManage: true
  })

  const toggleSubmenu = (key: string) => {
    setOpenSubmenus(prev => ({ ...prev, [key]: !prev[key] }))
  }

  const handleLogout = () => {
    if (window.confirm('确认退出登录吗?')) {
      dispatch(logout())
      navigate('/login')
    }
  }

  const isActive = (path: string) => location.pathname === path

  const NavItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => (
    <li>
      <Link to={to} className={cn(
        "flex items-center gap-3 px-4 py-3 mx-2 rounded-lg text-gray-100/80 hover:bg-white/10 hover:text-white transition-all duration-200 group",
        isActive(to) && "bg-blue-600/90 text-white shadow-md shadow-blue-900/20 font-medium"
      )}>
        <Icon size={18} className={cn("transition-transform group-hover:scale-110", isActive(to) && "scale-110")} /> 
        <span>{label}</span>
      </Link>
    </li>
  )

  const SubMenuItem = ({ to, icon: Icon, label }: { to: string, icon: any, label: string }) => (
    <li>
      <Link to={to} className={cn(
        "flex items-center gap-3 pl-11 pr-4 py-2.5 mx-2 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-all duration-200 relative",
        isActive(to) && "text-blue-200 bg-blue-900/30 font-medium before:content-[''] before:absolute before:left-0 before:top-1/2 before:-translate-y-1/2 before:w-1 before:h-4 before:bg-blue-400 before:rounded-r-full"
      )}>
        <Icon size={16} className={cn("opacity-70", isActive(to) && "opacity-100 text-blue-400")} />
        <span>{label}</span>
      </Link>
    </li>
  )

  return (
    <div className="fixed inset-0 p-0 m-0 overflow-hidden flex flex-col bg-gray-900">
      {/* Background with overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center transition-all duration-1000 ease-in-out scale-[1.02]"
        style={{ backgroundImage: "url('/src/assets/11.jpg')" }}
      />
      <div className="absolute inset-0 z-0 bg-gray-900/40 backdrop-blur-sm" />
      
      {/* Header */}
      <header className="h-[64px] relative z-20 bg-white/10 backdrop-blur-md border-b border-white/10 flex justify-between items-center px-6 shrink-0 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/30">
            <Menu className="text-white w-5 h-5" />
          </div>
          <span className="text-white text-xl font-bold tracking-wide font-sans">志愿管理后台</span>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3 bg-white/10 px-4 py-1.5 rounded-full border border-white/10 backdrop-blur-sm">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-indigo-500 flex items-center justify-center text-white text-xs font-bold border-2 border-white/20">
              {loginName.charAt(0).toUpperCase()}
            </div>
            <span className="text-white/90 text-sm font-medium">{loginName}</span>
          </div>
          
          <div className="h-6 w-px bg-white/20 mx-1"></div>
          
          <button className="text-white/70 hover:text-white transition-colors p-2 hover:bg-white/10 rounded-full">
            <Edit size={18} />
          </button>
          
          <button 
            onClick={handleLogout} 
            className="flex items-center gap-2 text-white/70 hover:text-rose-300 transition-colors p-2 hover:bg-rose-500/10 rounded-full"
            title="退出登录"
          >
            <LogOut size={18} />
          </button>
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden relative z-10">
        {/* Sidebar */}
        <aside className="w-[240px] h-full bg-black/20 backdrop-blur-md border-r border-white/5 overflow-y-auto overflow-x-hidden custom-scrollbar flex flex-col">
          <nav className="flex-1 py-4">
            <ul className="space-y-1">
              <div className="px-6 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">主要功能</div>
              <NavItem to="/index" icon={Home} label="首页" />
              <NavItem to="/user" icon={User} label="用户管理" />

              <div className="my-2 border-t border-white/5 mx-4"></div>
              <div className="px-6 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">业务管理</div>

              {/* Volunteer Management Submenu */}
              <li>
                <div 
                  onClick={() => toggleSubmenu('voluntManage')}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 mx-2 rounded-lg text-gray-100/80 hover:bg-white/10 hover:text-white cursor-pointer transition-all duration-200 select-none",
                    openSubmenus.voluntManage && "text-white"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Users size={18} /> 
                    <span>志愿者管理</span>
                  </div>
                  {openSubmenus.voluntManage ? <ChevronDown size={14} className="text-gray-400" /> : <ChevronRight size={14} className="text-gray-400" />}
                </div>
                <div className={cn(
                  "grid transition-all duration-300 ease-in-out overflow-hidden",
                  openSubmenus.voluntManage ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}>
                  <ul className="overflow-hidden bg-black/10 rounded-b-lg mx-2 mb-1 pb-1">
                    <SubMenuItem to="/volunt" icon={User} label="志愿者信息" />
                    <SubMenuItem to="/volunteer" icon={BarChart} label="数据统计" />
                  </ul>
                </div>
              </li>

              {/* Active Management Submenu */}
              <li>
                <div 
                  onClick={() => toggleSubmenu('activeManage')}
                  className={cn(
                    "flex items-center justify-between px-4 py-3 mx-2 rounded-lg text-gray-100/80 hover:bg-white/10 hover:text-white cursor-pointer transition-all duration-200 select-none",
                    openSubmenus.activeManage && "text-white"
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Activity size={18} /> 
                    <span>志愿活动管理</span>
                  </div>
                  {openSubmenus.activeManage ? <ChevronDown size={14} className="text-gray-400" /> : <ChevronRight size={14} className="text-gray-400" />}
                </div>
                <div className={cn(
                  "grid transition-all duration-300 ease-in-out overflow-hidden",
                  openSubmenus.activeManage ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                )}>
                  <ul className="overflow-hidden bg-black/10 rounded-b-lg mx-2 mb-1 pb-1">
                    <SubMenuItem to="/active" icon={Activity} label="活动列表" />
                    <SubMenuItem to="/activity" icon={Share2} label="活动分类" />
                    <SubMenuItem to="/feedback" icon={MessageSquare} label="活动反馈" />
                  </ul>
                </div>
              </li>

              <div className="my-2 border-t border-white/5 mx-4"></div>
              <div className="px-6 py-2 text-xs font-semibold text-gray-400 uppercase tracking-wider">系统设置</div>

              <NavItem to="/organization" icon={HelpCircle} label="志愿组织" />
              <NavItem to="/reward" icon={MoreHorizontal} label="积分奖品" />

              {userId === 33 && (
                <NavItem to="/role" icon={AlertTriangle} label="角色管理" />
              )}
            </ul>
          </nav>
          
          <div className="p-4 border-t border-white/5 text-xs text-center text-gray-500">
            © 2025 志愿服务系统
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 h-full bg-white/90 overflow-y-auto p-6 relative">
          {/* Decorative background element inside main content */}
          <div className="absolute top-0 left-0 w-full h-40 bg-gradient-to-b from-gray-100 to-transparent pointer-events-none" />
          
          <div className="relative z-10 min-h-full animate-fade-in">
             <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}

export default Layout
