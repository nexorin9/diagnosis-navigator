interface NavigationControlsProps {
  onRestart: () => void;
  canGoBack: boolean;
  onBack?: () => void;
  showEvidence?: boolean;
  onEvidenceClick?: () => void;
}

function NavigationControls({
  onRestart,
  canGoBack,
  onBack,
  showEvidence,
  onEvidenceClick,
}: NavigationControlsProps) {
  return (
    <div className="navigation-controls flex items-center justify-between p-4 bg-white border-t border-gray-200 sticky.bottom-0">
      <div className="flex items-center space-x-3">
        <button
          onClick={onRestart}
          className="flex items-center px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
          title="重新开始本案例"
        >
          <svg
            className="w-5 h-5 mr-2"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
            />
          </svg>
          重置
        </button>

        {canGoBack && onBack && (
          <button
            onClick={onBack}
            className="flex items-center px-4 py-2 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg font-medium transition-colors"
            title="返回上一步"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 17l-5-5m0 0l5-5m-5 5h12"
              />
            </svg>
            上一步
          </button>
        )}

        {showEvidence && onEvidenceClick && (
          <button
            onClick={onEvidenceClick}
            className="flex items-center px-4 py-2 bg-purple-100 hover:bg-purple-200 text-purple-700 rounded-lg font-medium transition-colors"
            title="查看证据摘要"
          >
            <svg
              className="w-5 h-5 mr-2"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
              />
            </svg>
            证据
          </button>
        )}
      </div>

      <div className="flex items-center space-x-4 text-sm text-gray-500">
        <div className="flex items-center">
          <kbd className="px-2 py-1 bg-gray-100 rounded border border-gray-300 font-mono text-xs mr-1">
            Esc
          </kbd>
          <span>关闭弹窗</span>
        </div>
        <div className="flex items-center">
          <kbd className="px-2 py-1 bg-gray-100 rounded border border-gray-300 font-mono text-xs mr-1">
            1-4
          </kbd>
          <span>选择选项</span>
        </div>
      </div>
    </div>
  );
}

export default NavigationControls;
