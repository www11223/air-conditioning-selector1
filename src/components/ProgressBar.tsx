interface ProgressBarProps {
  current: number;
  total: number;
  steps: string[];
}

export function ProgressBar({ current, total, steps }: ProgressBarProps) {
  const progress = ((current + 1) / total) * 100;
  
  return (
    <div className="glass-effect border-b border-surface-200/50 sticky top-14 z-40">
      <div className="max-w-lg mx-auto px-4 py-4">
        <div className="flex items-center justify-between mb-3">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`flex flex-col items-center transition-all duration-300 ${
                index <= current ? 'text-primary-600' : 'text-surface-400'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold mb-1 transition-all duration-300 ${
                  index <= current
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-md'
                    : 'bg-surface-200 text-surface-500'
                }`}
              >
                {index < current ? (
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  index + 1
                )}
              </div>
              <span className="text-xs font-medium">{step}</span>
            </div>
          ))}
        </div>
        <div className="h-2.5 bg-surface-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-primary-500 via-primary-400 to-primary-500 rounded-full transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
