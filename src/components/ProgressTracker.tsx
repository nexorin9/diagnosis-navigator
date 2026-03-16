import { useState, useEffect } from 'react';

interface ProgressTrackerProps {
  currentStep: number;
  totalSteps: number;
  score: number;
  optimalScore: number;
  caseTitle?: string;
}

function ProgressTracker({
  currentStep,
  totalSteps,
  score,
  optimalScore,
  caseTitle,
}: ProgressTrackerProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const progressPercent = totalSteps > 0 ? Math.min(100, (currentStep / totalSteps) * 100) : 0;
  const scorePercent = optimalScore > 0 ? Math.min(100, (score / optimalScore) * 100) : 0;

  return (
    <div
      className={`progress-tracker bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden transition-all duration-150 ${
        mounted ? 'opacity-100 transform-none' : 'opacity-0 transformtranslate-y-4'
      }`}
    >
      {/* Case Info */}
      {caseTitle && (
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 p-4 text-white">
          <h3 className="font-semibold text-lg truncate" title={caseTitle}>
            {caseTitle}
          </h3>
          <p className="text-gray-400 text-sm mt-1">
            步骤 {currentStep} / {totalSteps}
          </p>
        </div>
      )}

      {/* Main Progress Bar */}
      <div className="p-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center">
            <div className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-600 font-bold mr-3">
              {currentStep}
            </div>
            <span className="text-gray-700 font-medium">当前步骤</span>
          </div>
          <span className="text-gray-500 text-sm">{Math.round(progressPercent)}%</span>
        </div>

        <div className="relative h-3 bg-gray-100 rounded-full overflow-hidden mb-6">
          <div
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-150 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
          <div className="absolute top-0 left-0 h-full bg-white/30 animate-pulse" style={{ width: '10%' }}></div>
        </div>

        {/* Scores */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-green-50 rounded-lg p-3">
            <div className="flex items-center mb-1">
              <svg
                className="w-5 h-5 text-green-600 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                />
              </svg>
              <span className="text-sm font-semibold text-green-800">您的得分</span>
            </div>
            <div className="text-2xl font-bold text-green-700">
              {score} / {optimalScore}
            </div>
            <div className="w-full bg-green-200 rounded-full h-1.5 mt-2 overflow-hidden">
              <div
                className="bg-green-500 h-full rounded-full transition-all duration-150"
                style={{ width: `${scorePercent}%` }}
              />
            </div>
          </div>

          <div className="bg-purple-50 rounded-lg p-3">
            <div className="flex items-center mb-1">
              <svg
                className="w-5 h-5 text-purple-600 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                />
              </svg>
              <span className="text-sm font-semibold text-purple-800">完成度</span>
            </div>
            <div className="text-2xl font-bold text-purple-700">
              {Math.round(progressPercent)}%
            </div>
            <div className="w-full bg-purple-200 rounded-full h-1.5 mt-2 overflow-hidden">
              <div
                className="bg-purple-500 h-full rounded-full transition-all duration-150"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProgressTracker;
