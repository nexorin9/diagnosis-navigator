import { Case, Ending } from '../types/case';
import { TreeState } from '../types/decision-tree';

interface EndingCardProps {
  ending: Ending;
  caseData: Case;
  treeState: TreeState;
  onRestart: () => void;
  onBackToLibrary: () => void;
  showExpertComparison: boolean;
  onShowExpertComparison: () => void;
}

/**
 * 结局卡片组件
 * 显示最终诊断、治疗计划、评分和专家路径对比
 */
function EndingCard({
  ending,
  caseData,
  treeState,
  onRestart,
  onBackToLibrary,
  showExpertComparison,
  onShowExpertComparison,
}: EndingCardProps) {
  // 计算得分百分比
  const scorePercentage = treeState.optimalScore > 0
    ? Math.round((treeState.score / treeState.optimalScore) * 100)
    : 0;

  // 根据结局类型获取样式和图标
  const getOutcomeInfo = () => {
    switch (ending.type) {
      case 'correct':
        return {
          title: '完美诊断！',
          subtitle: '您的诊断与标准答案完全一致',
          iconColor: 'text-green-600',
          iconBg: 'bg-green-100',
          borderColor: 'border-green-200',
          backgroundColor: 'bg-green-50',
        };
      case 'incorrect':
        return {
          title: '诊断有误',
          subtitle: '您的诊断与标准答案不一致',
          iconColor: 'text-red-600',
          iconBg: 'bg-red-100',
          borderColor: 'border-red-200',
          backgroundColor: 'bg-red-50',
        };
      case 'partial':
        return {
          title: '部分正确',
          subtitle: '您的诊断基本正确，但路径可以优化',
          iconColor: 'text-yellow-600',
          iconBg: 'bg-yellow-100',
          borderColor: 'border-yellow-200',
          backgroundColor: 'bg-yellow-50',
        };
      case 'incomplete':
        return {
          title: '诊断不完整',
          subtitle: '还需要更多信息才能做出准确诊断',
          iconColor: 'text-blue-600',
          iconBg: 'bg-blue-100',
          borderColor: 'border-blue-200',
          backgroundColor: 'bg-blue-50',
        };
      default:
        return {
          title: '诊断完成',
          subtitle: '感谢您完成本次诊断流程',
          iconColor: 'text-gray-600',
          iconBg: 'bg-gray-100',
          borderColor: 'border-gray-200',
          backgroundColor: 'bg-gray-50',
        };
    }
  };

  const outcome = getOutcomeInfo();

  // 获取专家路径选项文本
  const getExpertPathText = () => {
    if (!caseData.expertPath || caseData.expertPath.length === 0) return [];

    const expertOptions: string[] = [];
    let currentNodeId = caseData.rootNodeId;
    const visited = new Set<string>();

    while (currentNodeId && !visited.has(currentNodeId)) {
      visited.add(currentNodeId);
      const node = caseData.nodes[currentNodeId];
      if (!node || !node.options) break;

      const optimalOption = node.options.find((o) => o.isOptimal);
      if (optimalOption) {
        expertOptions.push(optimalOption.text);
        currentNodeId = optimalOption.nextNodeId;
      } else {
        break;
      }
    }

    return expertOptions;
  };

  const expertOptions = getExpertPathText();

  return (
    <div className="ending-card-container max-w-4xl mx-auto p-4">
      {/* Header with outcome icon */}
      <div className={`text-center py-8 ${outcome.backgroundColor} rounded-2xl mb-6`}>
        <div className={`inline-flex items-center justify-center w-24 h-24 ${outcome.iconBg} rounded-full mb-6`}>
          <svg
            className={`w-12 h-12 ${outcome.iconColor}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            {ending.type === 'correct' ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            ) : ending.type === 'incorrect' ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            ) : ending.type === 'partial' ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            )}
          </svg>
        </div>
        <h2 className={`text-3xl font-bold ${outcome.iconColor} mb-2`}>
          {outcome.title}
        </h2>
        <p className="text-gray-700">
          {outcome.subtitle}
        </p>
      </div>

      {/* Score and progress card */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6 border border-gray-200">
        <h3 className="text-xl font-semibold text-gray-900 mb-6 flex items-center">
          <svg
            className="w-6 h-6 mr-2 text-blue-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
            />
          </svg>
          评分详情
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          {/* Score display */}
          <div className={`text-center p-4 rounded-lg ${outcome.borderColor} border`}>
            <p className="text-sm text-gray-600 mb-2">您的得分</p>
            <p className={`text-4xl font-bold ${outcome.iconColor}`}>
              {treeState.score}
            </p>
            <p className="text-sm text-gray-500 mt-1">/ {treeState.optimalScore} 分</p>
          </div>

          {/* Score percentage */}
          <div className="text-center p-4 rounded-lg bg-blue-50 border border-blue-200">
            <p className="text-sm text-blue-600 mb-2">得分率</p>
            <p className="text-4xl font-bold text-blue-700">
              {scorePercentage}%
            </p>
            <p className="text-sm text-blue-500 mt-1">
              {scorePercentage >= 80 ? '优秀' : scorePercentage >= 60 ? '良好' : '还需努力'}
            </p>
          </div>

          {/* Case info */}
          <div className="text-center p-4 rounded-lg bg-gray-50 border border-gray-200">
            <p className="text-sm text-gray-600 mb-2">难度等级</p>
            <p className="text-xl font-bold text-gray-800 capitalize">
              {caseData.difficulty}
            </p>
            <p className="text-sm text-gray-500 mt-1">{caseData.specialty}</p>
          </div>
        </div>

        {/* Score bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>进度条</span>
            <span>{scorePercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-1000 ease-out ${colorForPercentage(scorePercentage)}`}
              style={{ width: `${scorePercentage}%` }}
            />
          </div>
        </div>
      </div>

      {/* Final diagnosis card */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6 border-l-4 border-blue-500">
        <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
          <svg
            className="w-6 h-6 mr-2 text-blue-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          最终诊断
        </h3>

        <div className="bg-blue-50 rounded-lg p-4 mb-4">
          <p className="text-sm text-gray-600 mb-1">诊断名称</p>
          <p className="text-lg font-semibold text-blue-900">
            {ending.finalDiagnosis.name}
            {ending.finalDiagnosis.icdCode && (
              <span className="ml-2 text-sm text-gray-500">({ending.finalDiagnosis.icdCode})</span>
            )}
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
              <span className="w-2 h-6 bg-green-500 rounded-full mr-3"></span>
              治疗方案
            </h4>
            <div className="p-4 bg-green-50 rounded-lg">
              <pre className="text-gray-700 whitespace-pre-wrap font-sans text-sm">
                {ending.treatmentPlan}
              </pre>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-gray-800 mb-2 flex items-center">
              <span className="w-2 h-6 bg-purple-500 rounded-full mr-3"></span>
              诊断推理
            </h4>
            <div className="p-4 bg-purple-50 rounded-lg">
              <p className="text-gray-700 leading-relaxed">{ending.reasoning}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Missed diagnoses and complications (if any) */}
      {(ending.missedDiagnoses && ending.missedDiagnoses.length > 0) ||
        (ending.complications && ending.complications.length > 0) ? (
        <div className="bg-yellow-50 rounded-xl shadow-md p-6 mb-6 border border-yellow-200">
          <h3 className="text-lg font-semibold text-yellow-900 mb-4 flex items-center">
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
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
              />
            </svg>
            注意事项
          </h3>

          {ending.missedDiagnoses && ending.missedDiagnoses.length > 0 && (
            <div className="mb-4">
              <h4 className="font-medium text-yellow-800 mb-2 text-sm">
                可能遗漏的诊断：
              </h4>
              <ul className="space-y-1">
                {ending.missedDiagnoses.map((diagnosis) => (
                  <li key={diagnosis.id} className="text-sm text-yellow-700">
                    - {diagnosis.name}
                    {diagnosis.icdCode && (
                      <span className="ml-1 text-gray-500">({diagnosis.icdCode})</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {ending.complications && ending.complications.length > 0 && (
            <div>
              <h4 className="font-medium text-yellow-800 mb-2 text-sm">
                可能的并发症：
              </h4>
              <ul className="space-y-1">
                {ending.complications.map((complication, index) => (
                  <li key={index} className="text-sm text-yellow-700">
                    - {complication}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : null}

      {/* Expert Comparison Section */}
      <div className="bg-white rounded-xl shadow-md p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-semibold text-gray-900 flex items-center">
            <svg
              className="w-6 h-6 mr-2 text-indigo-600"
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
            专家路径对比
          </h3>
          <button
            onClick={onShowExpertComparison}
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            {showExpertComparison ? '收起对比' : '查看对比'}
          </button>
        </div>

        {showExpertComparison && (
          <div className="animate-fade-in">
            <div className="bg-indigo-50 rounded-lg p-4 mb-4">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="text-center p-3 bg-white rounded-lg">
                  <p className="text-sm text-gray-600">您的路径长度</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {treeState.pathHistory.length - 1}
                  </p>
                </div>
                <div className="text-center p-3 bg-white rounded-lg">
                  <p className="text-sm text-gray-600">专家路径长度</p>
                  <p className="text-2xl font-bold text-indigo-900">
                    {expertOptions.length}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="font-semibold text-gray-800 text-sm">
                专家建议的决策路径：
              </h4>
              {expertOptions.map((option, index) => (
                <div
                  key={index}
                  className="flex items-start p-3 bg-green-50 rounded-lg border border-green-100"
                >
                  <span className="flex-shrink-0 w-6 h-6 rounded-full bg-green-600 text-white flex items-center justify-center text-xs font-bold mr-3">
                    {index + 1}
                  </span>
                  <p className="text-sm text-gray-800 leading-relaxed">{option}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Action buttons */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-8">
        <button
          onClick={onRestart}
          className="w-full sm:w-auto px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 flex items-center justify-center"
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
          重新开始
        </button>

        <button
          onClick={onBackToLibrary}
          className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 hover:border-gray-400 transition-all flex items-center justify-center"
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
              d="M19 13l-7 7-7-7m14-8l-7 7-7-7"
            />
          </svg>
          返回案例库
        </button>
      </div>
    </div>
  );
}

/**
 * 根据百分比返回对应的颜色
 */
function colorForPercentage(percentage: number): string {
  if (percentage >= 90) return 'bg-green-600';
  if (percentage >= 75) return 'bg-blue-600';
  if (percentage >= 60) return 'bg-indigo-600';
  if (percentage >= 40) return 'bg-yellow-600';
  return 'bg-red-600';
}

export default EndingCard;
