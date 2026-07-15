import { Calculator, Github, Mail } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-white/80 backdrop-blur-sm border-t border-surface-200/50 py-6 mt-8">
      <div className="max-w-lg mx-auto px-4">
        <div className="flex items-center justify-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
            <Calculator className="w-4 h-4 text-white" />
          </div>
          <span className="font-semibold text-surface-700">空调选型助手</span>
        </div>
        
        <p className="text-center text-sm text-surface-500 mb-4 leading-relaxed">
          中立专业的空调选购指导工具，科学计算热负荷，精准匹数推荐
        </p>
        
        <div className="flex items-center justify-center gap-4 mb-4">
          <a href="#" className="btn-icon" aria-label="GitHub">
            <Github className="w-4 h-4" />
          </a>
          <a href="#" className="btn-icon" aria-label="联系我们">
            <Mail className="w-4 h-4" />
          </a>
        </div>
        
        <p className="text-center text-xs text-surface-400">
          计算结果仅供参考，实际选型建议咨询专业暖通工程师
        </p>
        
        <p className="text-center text-xs text-surface-300 mt-2">
          Version 1.0.0
        </p>
      </div>
    </footer>
  );
}