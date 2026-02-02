import { useState } from 'react';
import { 
  CalendarDays, 
  Users, 
  Stethoscope, 
  FileText, 
  MessageSquare,
  Menu,
  X,
  UserCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAppStore } from '@/store';
import type { Doctor } from '@/types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const navItems = [
  { id: 'appointments', label: '预约挂号', icon: CalendarDays },
  { id: 'preparation', label: '诊前准备', icon: Users },
  { id: 'diagnosis', label: '四诊记录', icon: Stethoscope },
  { id: 'prescription', label: '处方管理', icon: FileText },
  { id: 'followup', label: '随访管理', icon: MessageSquare },
];

export function Layout({ children, activeTab, onTabChange }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const currentDoctor = useAppStore((state: { currentDoctor: Doctor | null }) => state.currentDoctor);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-orange-50 to-red-50 flex">
      {/* 侧边导航 - 桌面端 */}
      <aside className="hidden lg:flex flex-col w-64 bg-white/80 backdrop-blur-xl border-r border-amber-200/50 shadow-lg">
        {/* Logo */}
        <div className="p-6 border-b border-amber-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-red-600 flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-lg">中</span>
            </div>
            <div>
              <h1 className="font-bold text-gray-800 text-lg">智能诊疗系统</h1>
              <p className="text-xs text-gray-500">中医辅助诊疗平台</p>
            </div>
          </div>
        </div>

        {/* 导航菜单 */}
        <nav className="flex-1 p-4 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500 to-red-500 text-white shadow-md'
                    : 'text-gray-600 hover:bg-amber-50 hover:text-amber-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* 医生信息 */}
        <div className="p-4 border-t border-amber-100">
          <div className="flex items-center gap-3 p-3 bg-amber-50/50 rounded-xl">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center">
              <UserCircle className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium text-gray-800 truncate">
                {currentDoctor?.name || '未登录'}
              </p>
              <p className="text-xs text-gray-500 truncate">
                {currentDoctor?.title || '医生'}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* 移动端头部 */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-amber-200/50">
        <div className="flex items-center justify-between p-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-amber-500 to-red-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">中</span>
            </div>
            <span className="font-bold text-gray-800">智能诊疗系统</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>

        {/* 移动端导航菜单 */}
        {sidebarOpen && (
          <nav className="px-4 pb-4 space-y-1 border-t border-amber-100 pt-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onTabChange(item.id);
                    setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-amber-500 to-red-500 text-white'
                      : 'text-gray-600 hover:bg-amber-50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
          </nav>
        )}
      </div>

      {/* 主内容区 */}
      <main className="flex-1 overflow-auto pt-16 lg:pt-0">
        <div className="p-4 lg:p-8 max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
