import { Option } from './case';

/**
 * 决策树节点
 */
export interface TreeNode {
  id: string;
  type: 'decision' | 'diagnosis' | 'ending';
}

/**
 * 决策树导航状态
 */
export interface TreeState {
  currentNodeId: string;
  pathHistory: string[];
  currentCaseId: string;
  score: number;
  optimalScore: number;
  isCompleted: boolean;
}

/**
 * 决策树导航选项
 */
export interface NavigationAction {
  option: Option;
  targetNodeId: string;
  isOptimal: boolean;
}

/**
 * 决策树遍历结果
 */
export interface TraversalResult {
  success: boolean;
  currentNode: TreeNode | null;
  availableOptions: NavigationAction[];
  error?: string;
}

/**
 * 路径历史记录
 */
export interface PathRecord {
  nodeId: string;
  optionId: string;
  timestamp: number;
  wasOptimal: boolean;
}

/**
 * 决策树引擎配置
 */
export interface EngineConfig {
  startNode?: string;
  trackOptimalPath?: boolean;
  maxAttempts?: number;
}

/**
 * 案例加载状态
 */
export type CaseStatus = 'idle' | 'loading' | 'loaded' | 'error';
