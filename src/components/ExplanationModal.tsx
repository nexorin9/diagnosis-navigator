import { useState } from 'react';

interface ExplanationModalProps {
  optionText: string;
  explanation: string;
  clinicalReasoning: string;
  isOptimal?: boolean;
  onClose: () => void;
}

function ExplanationModal({
  optionText,
  explanation,
  clinicalReasoning,
  isOptimal,
  onClose,
}: ExplanationModalProps) {
  const [showMore, setShowMore] = useState(false);

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center p-4 z-50 transition-opacity duration-150"
      onClick={handleOverlayClick}
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col animate-fade-in-up"
        role="dialog"
        aria-modal="true"
        aria-labelledby="explanation-title"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-6 text-white">
          <div className="flex justify-between items-start">
            <div>
              <h2 id="explanation-title" className="text-2xl font-bold">
                解释说明
              </h2>
              <p className="text-purple-100 mt-1">{optionText}</p>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-purple-200 transition-colors duration-100 p-1 rounded-lg hover:bg-white hover:bg-opacity-10"
              aria-label="关闭"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          {/* Explanation */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
              <span className="w-2 h-6 bg-green-500 rounded-full mr-2"></span>
              正确性解释
            </h3>
            <div className={`p-4 rounded-lg ${isOptimal ? 'bg-green-50' : 'bg-yellow-50'}`}>
              <p className={`text-gray-700 leading-relaxed ${isOptimal ? 'text-green-900' : 'text-yellow-900'}`}>
                {explanation}
              </p>
            </div>
          </div>

          {/* Clinical Reasoning */}
          <div className="mb-6">
            <h3 className="font-semibold text-gray-800 mb-2 flex items-center">
              <span className="w-2 h-6 bg-blue-500 rounded-full mr-2"></span>
              临床推理
            </h3>
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-gray-700 leading-relaxed text-blue-900">
                {clinicalReasoning}
              </p>
            </div>
          </div>

          {/* Optimal Indicator */}
          {isOptimal !== undefined && (
            <div className={`p-4 rounded-lg flex items-start ${isOptimal ? 'bg-green-100' : 'bg-red-100'}`}>
              <div className="flex-shrink-0 mr-3">
                {isOptimal ? (
                  <svg className="w-6 h-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                )}
              </div>
              <div>
                <h4 className={`font-semibold ${isOptimal ? 'text-green-800' : 'text-red-800'}`}>
                  {isOptimal ? '这是最优选择' : '这不是最优选择'}
                </h4>
                <p className={`text-sm mt-1 ${isOptimal ? 'text-green-700' : 'text-red-700'}`}>
                  {isOptimal
                    ? '选择这条路径将有助于到达最佳诊断结果。'
                    : '这条路径可能会导致次优的诊断结果。'}
                </p>
              </div>
            </div>
          )}

          {/* Why this question? */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <button
              onClick={() => setShowMore(!showMore)}
              className="flex items-center text-blue-600 hover:text-blue-800 font-medium transition-colors duration-100"
            >
              <svg
                className={`w-5 h-5 mr-2 transition-transform duration-150 ${showMore ? 'rotate-180' : ''}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
              为什么问这个问题？
            </button>
            {showMore && (
              <div className="mt-3 p-4 bg-gray-50 rounded-lg text-gray-600 text-sm">
                这个问题旨在评估您对{' '}
                <span className="font-medium text-gray-800">{optionText}</span>
                的理解和临床推理能力。通过分析患者的症状、体征和检查结果，
                您需要做出最合适的诊断决策。这是临床思维训练的关键环节。
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-gray-50 border-t border-gray-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-medium hover:from-blue-700 hover:to-indigo-700 transition-all duration-150 shadow-sm"
          >
            继续
          </button>
        </div>
      </div>
    </div>
  );
}

export default ExplanationModal;
