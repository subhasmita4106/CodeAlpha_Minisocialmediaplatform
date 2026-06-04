import { Home, PlusCircle, Bell, User } from 'lucide-react';
import { TabType } from '../types';

interface NavbarProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  hasUnreadAlerts: boolean;
}

export default function Navbar({ activeTab, onTabChange, hasUnreadAlerts }: NavbarProps) {
  const tabs = [
    { id: 'home' as TabType, label: 'Home', Icon: Home },
    { id: 'create' as TabType, label: 'Create', Icon: PlusCircle },
    { id: 'alerts' as TabType, label: 'Alerts', Icon: Bell, badge: hasUnreadAlerts },
    { id: 'profile' as TabType, label: 'Profile', Icon: User }
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-40 bg-white/80 backdrop-blur-md border-t border-gray-100 shadow-[0px_-4px_20px_rgba(0,0,0,0.03)] rounded-t-2xl">
      <div className="flex justify-around items-center h-20 px-4 max-w-xl mx-auto relative select-none">
        {tabs.map(({ id, label, Icon, badge }) => {
          const isActive = activeTab === id;

          return (
            <button
              key={id}
              onClick={() => onTabChange(id)}
              className={`flex flex-col items-center justify-center py-1 transition-all duration-300 relative cursor-pointer ${
                isActive
                  ? 'text-blue-600 font-bold bg-blue-50/70 rounded-2xl px-5'
                  : 'text-gray-400 hover:text-gray-600 px-4'
              }`}
              id={`nav-tab-${id}`}
              title={label}
            >
              <div className="relative">
                <Icon
                  size={22}
                  className={`transition-all duration-300 ${
                    isActive ? 'scale-110 fill-blue-50/10 stroke-[2.5px]' : 'hover:scale-105'
                  }`}
                />

                {/* Unread Alert Red Badge Overlays */}
                {badge && (
                  <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white animate-pulse"></span>
                )}
              </div>
              <span className="text-[10px] font-semibold mt-1 tracking-tight">
                {label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
