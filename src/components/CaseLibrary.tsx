import { useState, useEffect } from 'react';
import { getAllCases, CaseData, getDifficultyCount } from '../data/sampleCases';

// 进度信息接口
interface CaseProgress {
  caseId: string;
  status: 'unstarted' | 'in-progress' | 'completed';
  lastStep?: number;
  score?: number;
  optimalScore?: number;
  attempts: number;
  completedAt?: number;
}

// 从 localStorage 读取进度
function loadProgress(caseId: string): CaseProgress | null {
  try {
    const stored = localStorage.getItem(`case-progress-${caseId}`);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (e) {
    console.error('Failed to load progress:', e);
  }
  return null;
}

// 保存进度到 localStorage
function saveProgress(progress: CaseProgress): void {
  try {
    localStorage.setItem(`case-progress-${progress.caseId}`, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to save progress:', e);
  }
}

// 获取案例状态
function getCaseStatus(progress: CaseProgress | null): 'unstarted' | 'in-progress' | 'completed' {
  if (!progress) return 'unstarted';
  if (progress.status === 'completed') return 'completed';
  return 'in-progress';
}

// 获取状态样式
const statusStyles = {
  unstarted: 'border-gray-200 bg-white',
  'in-progress': 'border-blue-200 bg-blue-50/30',
  completed: 'border-green-200 bg-green-50/30',
};

const statusBadgeStyles = {
  unstarted: 'bg-gray-100 text-gray-600',
  'in-progress': 'bg-blue-100 text-blue-800',
  completed: 'bg-green-100 text-green-800',
};

const statusLabels = {
  unstarted: '未开始',
  'in-progress': '进行中',
  completed: '已完成',
};

interface CaseCardProps {
  caseData: CaseData;
  onClick: (caseId: string) => void;
  onProgressUpdate: (progress: CaseProgress) => void;
}

function CaseCard({ caseData, onClick, onProgressUpdate }: CaseCardProps) {
  const [progress, setProgress] = useState<CaseProgress | null>(null);
  const [localScore, setLocalScore] = useState<number>(0);
  const [localOptimalScore] = useState<number>(3); // 示例案例的最优分数

  useEffect(() => {
    // 加载进度
    const savedProgress = loadProgress(caseData.id);
    if (savedProgress) {
      setProgress(savedProgress);
      setLocalScore(savedProgress.score || 0);
    }
  }, [caseData.id]);

  const status = getCaseStatus(progress);

  const handleCaseClick = () => {
    // 更新进度为进行中
    const newProgress: CaseProgress = {
      caseId: caseData.id,
      status: 'in-progress',
      attempts: progress?.attempts || 0,
      lastStep: 0,
      score: 0,
      optimalScore: localOptimalScore,
    };

    if (!progress) {
      // 新案例，初始化 attempts
      newProgress.attempts = 1;
    }

    saveProgress(newProgress);
    setProgress(newProgress);
    setLocalScore(0);
    onProgressUpdate(newProgress);

    onClick(caseData.id);
  };

  const difficultyColors: Record<string, string> = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    expert: 'bg-red-100 text-red-800',
  };

  return (
    <div
      className={`case-card bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-all duration-200 cursor-pointer border-2 ${
        statusStyles[status]
      }`}
      onClick={handleCaseClick}
    >
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-xl font-bold text-gray-900">{caseData.title}</h3>
        <span
          className={`px-3 py-1 rounded-full text-sm font-medium ${difficultyColors[caseData.difficulty]}`}
        >
          {caseData.difficulty === 'beginner' && '入门'}
          {caseData.difficulty === 'intermediate' && '中级'}
          {caseData.difficulty === 'expert' && '专家'}
        </span>
      </div>

      <p className="text-gray-600 mb-4">{caseData.description}</p>

      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
        <span>{caseData.specialty}</span>
        <span>预计 {caseData.estimatedTimeMinutes} 分钟</span>
      </div>

      {/* 进度状态徽章 */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100">
        <span
          className={`px-3 py-1 rounded-full text-xs font-medium ${statusBadgeStyles[status]}`}
        >
          {statusLabels[status]}
        </span>

        {/* 分数显示 */}
        {progress && (progress.status === 'in-progress' || progress.status === 'completed') && (
          <div className="flex items-center space-x-3 text-sm">
            <div className="flex items-center text-green-600">
              <svg
                className="w-4 h-4 mr-1"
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
              <span className="font-semibold">
                {localScore} / {localOptimalScore}
              </span>
            </div>
            {progress.attempts > 1 && (
              <div className="flex items-center text-blue-600">
                <svg
                  className="w-4 h-4 mr-1"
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
                <span className="font-semibold">{progress.attempts}次</span>
              </div>
            )}
          </div>
        )}
      </div>

      {/* 进度条 */}
      {progress && progress.status === 'in-progress' && (
        <div className="mt-3">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>进度</span>
            <span>{progress.lastStep ? `${progress.lastStep} step` : '0%'}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-1.5">
            <div
              className="bg-blue-500 h-1.5 rounded-full transition-all duration-300"
              style={{ width: '0%' }}
            ></div>
          </div>
        </div>
      )}
    </div>
  );
}

// 统计信息组件
function StatisticsBar() {
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    inProgress: 0,
    beginner: 0,
    intermediate: 0,
    expert: 0,
  });

  useEffect(() => {
    // 加载所有案例数据
    const allCases = getAllCases();
    const completed = allCases.filter((caseData) => {
      const savedProgress = loadProgress(caseData.id);
      return savedProgress?.status === 'completed';
    }).length;

    const inProgress = allCases.filter((caseData) => {
      const savedProgress = loadProgress(caseData.id);
      return savedProgress?.status === 'in-progress';
    }).length;

    setStats({
      total: allCases.length,
      completed,
      inProgress,
      beginner: getDifficultyCount('beginner'),
      intermediate: getDifficultyCount('intermediate'),
      expert: getDifficultyCount('expert'),
    });
  }, []);

  if (stats.total === 0) return null;

  return (
    <div className="stats-bar bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-6 text-white mb-8 shadow-lg">
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 text-center">
        <div className="stats-item">
          <div className="text-3xl font-bold text-blue-400">{stats.total}</div>
          <div className="text-sm text-gray-300 mt-1">總案例</div>
        </div>
        <div className="stats-item">
          <div className="text-3xl font-bold text-green-400">{stats.completed}</div>
          <div className="text-sm text-gray-300 mt-1">已完成</div>
        </div>
        <div className="stats-item">
          <div className="text-3xl font-bold text-blue-400">{stats.inProgress}</div>
          <div className="text-sm text-gray-300 mt-1">進行中</div>
        </div>
        <div className="stats-item">
          <div className="text-3xl font-bold text-green-400">{stats.beginner}</div>
          <div className="text-sm text-gray-300 mt-1">入门</div>
        </div>
        <div className="stats-item">
          <div className="text-3xl font-bold text-yellow-400">{stats.intermediate}</div>
          <div className="text-sm text-gray-300 mt-1">中级</div>
        </div>
      </div>
    </div>
  );
}

interface CaseLibraryProps {
  onSelectCase: (caseId: string) => void;
}

function CaseLibrary({ onSelectCase }: CaseLibraryProps) {
  const cases = getAllCases();

  return (
    <div className="case-library max-w-7xl mx-auto p-6">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
          诊断导航器
        </h1>
        <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
          通过交互式决策树练习临床诊断推理
        </p>
      </div>

      {/* 统计信息 */}
      <StatisticsBar />

      {/* 案例数量说明 */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          可用案例
          <span className="ml-3 text-sm font-normal text-gray-500">
            ({cases.length} 个案例)
          </span>
        </h2>
      </div>

      {/* 案例网格 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cases.map((caseData) => (
          <CaseCard
            key={caseData.id}
            caseData={caseData}
            onClick={onSelectCase}
            onProgressUpdate={() => {}}
          />
        ))}
      </div>

      {/* 提示信息 */}
      {cases.length === 0 && (
        <div className="text-center py-12 bg-gray-50 rounded-xl">
          <p className="text-gray-500">暂无可用案例</p>
        </div>
      )}

      {/* 底部说明 */}
      <div className="mt-12 text-center text-sm text-gray-500">
        <p>点击卡片开始案例，您的进度将自动保存</p>
      </div>
    </div>
  );
}

export default CaseLibrary;
