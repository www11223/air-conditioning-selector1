import { ArrowLeft, Home, Menu, X } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';

interface HeaderProps {
  title: string;
  showBack?: boolean;
  actions?: React.ReactNode;
}

export function Header({ title, showBack = false, actions }: HeaderProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [showMenu, setShowMenu] = useState(false);
  
  const handleBack = () => {
    if (location.pathname === '/calculator') {
      navigate('/');
    } else {
      navigate(-1);
    }
  };
  
  const navItems = [
    { label: '首页', path: '/' },
    { label: '测算', path: '/calculator' },
    { label: '对比', path: '/comparison' },
  ];
  
  return (
    <header className="sticky top-0 z-50 glass-effect">
      <div className="max-w-lg mx-auto px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {showBack && (
            <button
              onClick={handleBack}
              className="btn-icon-primary"
              aria-label="返回"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
          )}
          {location.pathname !== '/' && !showBack && (
            <button
              onClick={() => navigate('/')}
              className="btn-icon-primary"
              aria-label="首页"
            >
              <Home className="w-5 h-5" />
            </button>
          )}
        </div>
        
        <h1 className="text-lg font-semibold text-surface-800 tracking-tight">{title}</h1>
        
        <div className="flex items-center gap-2">
          {actions}
          {location.pathname === '/' && (
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="btn-icon"
              aria-label="菜单"
            >
              {showMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          )}
        </div>
      </div>
      
      {showMenu && (
        <div className="absolute top-14 left-0 right-0 glass-effect border-t border-surface-100/50 animate-slide-up-fast">
          <nav className="max-w-lg mx-auto px-4 py-2">
            {navItems.map((item) => (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setShowMenu(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-all duration-200 ease-[cubic-bezier(0.4,0,0.2,1)] ${
                  location.pathname === item.path
                    ? 'bg-primary-50 text-primary-600'
                    : 'text-surface-700 hover:bg-surface-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}