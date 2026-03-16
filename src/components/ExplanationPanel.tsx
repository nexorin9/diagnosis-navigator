import { useState } from 'react';
import { getExplanationTemplate, getCaseSpecificExplanation, getEvidenceLevelDescription } from '../data/explanations';

interface ExplanationPanelProps {
  optionId: string;
  optionText: string;
  explanation: string;
  clinicalReasoning: string;
  isOptimal?: boolean;
  className?: string;
  showMetaExplanation?: boolean;
}

/**
 * 解释面板组件
 * 以内联方式显示详细解释和临床推理，不使用弹窗
 */
function ExplanationPanel({
  optionId,
  optionText,
  explanation,
  clinicalReasoning,
  isOptimal,
  className = '',
  showMetaExplanation = true,
}: ExplanationPanelProps) {
  const [showMeta, setShowMeta] = useState(false);

  // 获取临床指南和专家解释
  const caseSpecific = getCaseSpecificExplanation(optionId);
  const template = getExplanationTemplate(optionId);
  const category = caseSpecific?.category || 'diagnosis';

  // 类别标签映射
  const categoryLabels: Record<string, string> = {
    diagnosis: '诊断评估',
    history: '病史采集',
    examination: '体格检查',
    investigation: '辅助检查',
    management: '治疗方案'
  };

  const categoryColors: Record<string, string> = {
    diagnosis: 'bg-blue-100 text-blue-800 border-blue-200',
    history: 'bg-green-100 text-green-800 border-green-200',
    examination: 'bg-purple-100 text-purple-800 border-purple-200',
    investigation: 'bg-orange-100 text-orange-800 border-orange-200',
    management: 'bg-red-100 text-red-800 border-red-200'
  };

  return (
    <div className={`explanation-panel bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden ${className}`}>
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-blue-100">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${categoryColors[category] || categoryColors.diagnosis}`}>
              {categoryLabels[category] || categoryLabels.diagnosis}
            </span>
            <h3 className="text-lg font-semibold text-gray-900">
              {isOptimal ? 'これは最优选择' : '这不是最优选择'}
            </h3>
          </div>
          {isOptimal !== undefined && (
            <div className={`flex items-center px-3 py-1 rounded-lg text-sm font-medium ${
              isOptimal ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
            }`}>
              {isOptimal ? (
                <>
                  <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  最优路径
                </>
              ) : (
                <>
                  <svg className="w-4 h-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  次优路径
                </>
              )}
            </div>
          )}
        </div>
        <p className="text-gray-600 mt-2 text-sm">{optionText}</p>
      </div>

      {/* Main Content */}
      <div className="p-6 space-y-6">
        {/* Clinical Explanation */}
        <div className="explanation-section">
          <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
            <span className="w-1 h-6 bg-green-500 rounded-full mr-3"></span>
            诊断解释
          </h4>
          <div className={`p-4 rounded-lg border ${
            isOptimal ? 'bg-green-50 border-green-100' : 'bg-yellow-50 border-yellow-100'
          }`}>
            <p className={`text-gray-700 leading-relaxed ${
              isOptimal ? 'text-green-900' : 'text-yellow-900'
            }`}>
              {explanation}
            </p>
          </div>
        </div>

        {/* Clinical Reasoning */}
        <div className="reasoning-section">
          <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
            <span className="w-1 h-6 bg-blue-500 rounded-full mr-3"></span>
            临床推理
          </h4>
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
            <p className="text-gray-700 leading-relaxed text-blue-900">
              {clinicalReasoning}
            </p>
          </div>
        </div>

        {/* Case-Specific Information */}
        {caseSpecific && (
          <div className="expert-info-section bg-indigo-50 rounded-lg p-4 border border-indigo-100">
            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
              <span className="w-1 h-6 bg-indigo-500 rounded-full mr-3"></span>
              专家信息
            </h4>
            <div className="space-y-2">
              <div className="flex items-start">
                <svg className="w-5 h-5 text-indigo-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-sm text-indigo-900">{caseSpecific.description}</p>
              </div>
              {caseSpecific.guidelines && caseSpecific.guidelines.length > 0 && (
                <div className="flex items-start mt-2">
                  <svg className="w-5 h-5 text-indigo-500 mr-2 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                  <div className="text-sm text-indigo-900">
                    <span className="font-medium">循证依据：</span>
                    {getEvidenceLevelDescription(caseSpecific.evidenceLevel)}
                    <div className="mt-1">
                      <span className="font-medium">相关指南：</span>
                      {caseSpecific.guidelines.join(', ')}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Meta Explanation - Why this question? */}
        {showMetaExplanation && (
          <div className="meta-explanation-section">
            <button
              onClick={() => setShowMeta(!showMeta)}
              className="w-full flex items-center justify-between p-3 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center text-gray-700 font-medium">
                <svg
                  className={`w-5 h-5 mr-2 transition-transform ${showMeta ? 'rotate-180' : ''}`}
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
                为什么这个问题重要？
              </div>
            </button>

            {showMeta && (
              <div className="mt-3 p-4 bg-indigo-50 rounded-lg border border-indigo-100 animate-fade-in">
                <h5 className="font-semibold text-indigo-900 mb-2 flex items-center">
                  <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  教育目的
                </h5>
                <p className="text-sm text-indigo-800 leading-relaxed">
                  这个问题旨在评估您对{' '}
                  <span className="font-medium text-indigo-900">{categoryLabels[category] || '临床评估'}</span>
                  的理解和应用能力。通过分析患者的症状、体征和检查结果，
                  您需要做出最合适的临床决策。这是临床思维训练的关键环节。
                </p>

                {/* Template-based educational content */}
                {template && (
                  <div className="mt-4 pt-4 border-t border-indigo-200">
                    <h6 className="font-medium text-indigo-900 text-sm mb-2">重点掌握：</h6>
                    <ul className="space-y-1 text-xs text-indigo-800">
                      {template.keyPoints.map((point, index) => (
                        <li key={index} className="flex items-start">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 mr-2 mt-1.5 flex-shrink-0"></span>
                          {point}
                        </li>
                      ))}
                    </ul>
                    {template.commonMistakes.length > 0 && (
                      <div className="mt-3">
                        <h6 className="font-medium text-indigo-900 text-sm mb-1">避免这些错误：</h6>
                        <ul className="space-y-1 text-xs text-red-700">
                          {template.commonMistakes.map((mistake, index) => (
                            <li key={index} className="flex items-start">
                              <span className="w-1.5 h-1.5 rounded-full bg-red-400 mr-2 mt-1.5 flex-shrink-0"></span>
                              {mistake}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 flex items-center justify-between">
        <span className="text-xs text-gray-500">
          基于临床指南和专家共识
        </span>
        {isOptimal !== undefined && (
          <span className="text-xs font-medium text-gray-600">
            选择此选项得{isOptimal ? '1' : '0'}分
          </span>
        )}
      </div>
    </div>
  );
}

export default ExplanationPanel;
