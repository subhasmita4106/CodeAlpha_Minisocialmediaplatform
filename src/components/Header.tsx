import { Search, User } from 'lucide-react';

interface HeaderProps {
  onSearchClick: () => void;
  onProfileClick: () => void;
}

export default function Header({ onSearchClick, onProfileClick }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="flex justify-between items-center px-6 h-16 w-full max-w-xl mx-auto">
        <button
          onClick={onSearchClick}
          className="text-blue-600 hover:bg-gray-50 transition-colors p-2 rounded-full active:scale-95 duration-150 cursor-pointer"
          title="Search"
          id="header-search-btn"
        >
          <Search size={22} />
        </button>
        <span className="font-sans font-bold text-2.5xl tracking-tight text-blue-600 select-none">
          Connect
        </span>
        <button
          onClick={onProfileClick}
          className="text-blue-600 hover:bg-gray-100 transition-colors p-2 rounded-full active:scale-95 duration-150 cursor-pointer"
          title="Profile"
          id="header-profile-btn"
        >
          <User size={22} className="fill-blue-50/10" />
        </button>
      </div>
    </header>
  );
}
