import { useState, useEffect, useCallback } from 'react';
import QuestionCard from './QuestionCard';
import ProgressTracker from './ProgressTracker';
import NavigationControls from './NavigationControls';
import ExplanationModal from './ExplanationModal';
import DecisionTreeVisual from './DecisionTreeVisual';
import EndingCard from './EndingCard';
import { Case, Option, TreeNode } from '../types/case';
import { TreeState } from '../types/decision-tree';
import { DecisionTreeEngine } from '../logic/decisionTreeEngine';
import { cases } from '../data/sampleCases';

// 类型定义
interface CaseViewProps {
  caseId: string;
  onBackToLibrary: () => void;
}

function CaseView({ caseId, onBackToLibrary }: CaseViewProps) {
  const [engine] = useState(() => new DecisionTreeEngine(cases));
  const [treeState, setTreeState] = useState<TreeState | null>(null);
  const [currentNode, setCurrentNode] = useState<TreeNode | null>(null);
  const [selectedOption, setSelectedOption] = useState<Option | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [showExpertComparison, setShowExpertComparison] = useState(false);

  // 获取当前案例数据
  const currentCaseData = treeState
    ? cases[treeState.currentCaseId as keyof typeof cases]
    : null;

  useEffect(() => {
    // 初始化案例
    const success = engine.initializeCase(caseId);
    if (success) {
      const state = engine.getCurrentState();
      const node = engine.getCurrentNode();
      setTreeState(state);
      setCurrentNode(node);
    } else {
      // 无效的 caseId，返回案例库
      onBackToLibrary();
    }
  }, [caseId, engine, onBackToLibrary]);

  // 处理选项选择
  const handleSelectOption = (_optionId: string, index: number) => {
    if (!currentNode?.options) return;

    const selected = currentNode.options[index];
    setSelectedOption(selected);
    setShowExplanation(true);
  };

  // 处理关闭解释
  const handleExplanationClose = () => {
    if (selectedOption && currentNode?.options) {
      // 执行导航
      const selectedIndex = currentNode.options.findIndex(
        (o) => o.id === selectedOption.id
      );
      if (selectedIndex !== -1) {
        const result = engine.navigate(selectedIndex);
        if (result.success) {
          const newState = result.newState;
          const newNode = engine.getCurrentNode();
          setTreeState(newState);
          setCurrentNode(newNode);
          setSelectedOption(null);
        }
      }
    }
    setShowExplanation(false);
  };

  // 重新开始
  const handleRestart = () => {
    if (window.confirm('确定要重新开始这个案例吗？')) {
      const success = engine.initializeCase(caseId);
      if (success) {
        setTreeState(engine.getCurrentState());
        setCurrentNode(engine.getCurrentNode());
        setShowExplanation(false);
        setSelectedOption(null);
      }
    }
  };

  // 返回上一步（可选功能）
  const handleGoBack = () => {
    if (engine.canGoBack() && window.confirm('确定要返回上一步吗？')) {
      engine.goBack();
      const newState = engine.getCurrentState();
      const newNode = engine.getCurrentNode();
      setTreeState(newState);
      setCurrentNode(newNode);
      setShowExplanation(false);
      setSelectedOption(null);
    }
  };

  // 处理决策树节点点击
  const handleNodeClick = (nodeId: string) => {
    // 可以跳转到特定节点（用于复习）
    if (nodeId !== currentNode?.id && window.confirm('跳转到该节点？')) {
      // 简单实现：只允许查看，不改变引擎状态
      const node = currentCaseData?.nodes[nodeId];
      if (node) {
        setCurrentNode(node);
        // 更新路径历史到该节点
        const pathIndex = treeState?.pathHistory.indexOf(nodeId) || 0;
        const newPath = treeState?.pathHistory.slice(0, pathIndex + 1) || [];
        setTreeState({
          ...treeState!,
          currentNodeId: nodeId,
          pathHistory: newPath,
          isCompleted: node.type === 'ending',
        });
      }
    }
  };

  // 获取总步骤数（当前路径长度）
  const totalSteps = treeState?.pathHistory.length || 0;
  const currentStep = treeState?.pathHistory.length || 0;

  // 键盘快捷键处理
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // 如果对话框打开，Esc 关闭
      if (showExplanation || showExpertComparison) {
        if (e.key === 'Escape') {
          setShowExplanation(false);
          setShowExpertComparison(false);
          e.preventDefault();
          return;
        }
      }

      // 数字键 1-4 选择选项
      if (!showExplanation && currentNode?.options) {
        const keyNumber = parseInt(e.key, 10);
        if (!isNaN(keyNumber) && keyNumber >= 1 && keyNumber <= currentNode.options.length) {
          const index = keyNumber - 1;
          const selected = currentNode.options[index];
          setSelectedOption(selected);
          setShowExplanation(true);
          e.preventDefault();
        }
      }
    },
    [showExplanation, showExpertComparison, currentNode]
  );

  useEffect(() => {
    // 添加键盘事件监听
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleKeyDown]);

  if (!treeState || !currentNode) {
    return (
      <div className="loading-case flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">加载案例中...</p>
        </div>
      </div>
    );
  }

  // 检查是否已完成
  if (treeState.isCompleted && currentNode.type === 'ending') {
    const currentCaseData = cases[treeState.currentCaseId as keyof typeof cases] as Case;
    return (
      <div className="ending-view-container max-w-5xl mx-auto p-4">
        <EndingCard
          ending={currentNode.ending!}
          caseData={currentCaseData}
          treeState={treeState}
          onRestart={handleRestart}
          onBackToLibrary={onBackToLibrary}
          showExpertComparison={showExpertComparison}
          onShowExpertComparison={() => setShowExpertComparison(!showExpertComparison)}
        />
      </div>
    );
  }

  // 获取当前问题
  const question =
    currentNode.type === 'decision' ? currentNode.decisionPoint : undefined;

  return (
    <div className="case-container max-w-7xl mx-auto p-4">
      {/* Header */}
      <div className="flex items-center mb-6">
        <button
          onClick={onBackToLibrary}
          className="flex items-center text-gray-600 hover:text-gray-900 mr-4"
        >
          <svg
            className="w-5 h-5 mr-1"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          返回案例库
        </button>
        <h1 className="text-2xl font-bold text-gray-900">诊断流程</h1>
      </div>

      {/* Progress Tracker */}
      <div className="mb-6">
        <ProgressTracker
          currentStep={currentStep}
          totalSteps={totalSteps}
          score={treeState.score}
          optimalScore={treeState.optimalScore}
          caseTitle={currentNode.type === 'decision' ? currentNode.decisionPoint?.title : '诊断节点'}
        />
      </div>

      {/* Decision Tree Visual */}
      {currentCaseData && (
        <div className="mb-6">
          <DecisionTreeVisual
            caseData={currentCaseData}
            currentNodeId={currentNode.id}
            pathHistory={treeState.pathHistory}
            onNodeClick={handleNodeClick}
            height={400}
          />
        </div>
      )}

      {/* Question Card */}
      {question ? (
        <div className="mb-6">
          <QuestionCard
            question={question}
            options={currentNode.options || []}
            onSelectOption={handleSelectOption}
          />
        </div>
      ) : (
        <div className="text-center py-12 bg-gray-50 rounded-xl">
          <p className="text-gray-600">已完成所有决策步骤</p>
        </div>
      )}

      {/* Navigation Controls */}
      <NavigationControls
        onRestart={handleRestart}
        canGoBack={engine.canGoBack()}
        onBack={handleGoBack}
      />

      {/* Explanation Modal */}
      {showExplanation && selectedOption && (
        <ExplanationModal
          optionText={selectedOption.text}
          explanation={selectedOption.explanation}
          clinicalReasoning={selectedOption.clinicalReasoning}
          isOptimal={selectedOption.isOptimal}
          onClose={handleExplanationClose}
        />
      )}
    </div>
  );
}

export default CaseView;
