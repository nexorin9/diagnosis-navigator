import { Case, Option, TreeNode, Ending, Diagnosis } from '../types/case';
import { TreeState, PathRecord, EngineConfig } from '../types/decision-tree';

/**
 * 决策树引擎类
 * 负责管理决策树的遍历、状态跟踪和导航
 */
export class DecisionTreeEngine {
  private cases: Record<string, Case> = {};
  private currentState: TreeState | null = null;
  private pathHistory: PathRecord[] = [];
  private config: EngineConfig;

  /**
   * 创建决策树引擎实例
   * @param cases 案例数据字典
   * @param config 配置选项
   */
  constructor(cases: Record<string, Case>, config: EngineConfig = {}) {
    this.cases = cases;
    this.config = {
      startNode: config.startNode,
      trackOptimalPath: config.trackOptimalPath ?? true,
      maxAttempts: config.maxAttempts,
    };
  }

  /**
   * 初始化案例
   * @param caseId 案例ID
   * @returns 是否成功初始化
   */
  public initializeCase(caseId: string): boolean {
    const caseData = this.cases[caseId];
    if (!caseData) {
      return false;
    }

    const rootNodeId = this.config.startNode || caseData.rootNodeId;
    const rootNode = caseData.nodes[rootNodeId];

    if (!rootNode) {
      return false;
    }

    // 检查根节点是否为 ending（单节点案例）
    const isRootEnding = rootNode.type === 'ending';

    // 重置状态
    this.currentState = {
      currentNodeId: rootNodeId,
      pathHistory: [rootNodeId],
      currentCaseId: caseId,
      score: 0,
      optimalScore: this.calculateOptimalScore(caseData),
      isCompleted: isRootEnding,
    };

    this.pathHistory = [
      {
        nodeId: rootNodeId,
        optionId: '',
        timestamp: Date.now(),
        wasOptimal: true,
      },
    ];

    return true;
  }

  /**
   * 导航到下一个节点
   * @param answerIndex 选项索引（在当前节点的options数组中的位置）
   * @returns 导航结果，包含成功状态和新的树状态
   */
  public navigate(answerIndex: number): {
    success: boolean;
    newState: TreeState | null;
    error?: string;
  } {
    if (!this.currentState) {
      return {
        success: false,
        newState: null,
        error: 'No case initialized. Call initializeCase first.',
      };
    }

    const currentCase = this.cases[this.currentState.currentCaseId];
    const currentNode = currentCase.nodes[this.currentState.currentNodeId];

    if (!currentNode || !currentNode.options) {
      return {
        success: false,
        newState: null,
        error: 'Current node has no options.',
      };
    }

    if (answerIndex < 0 || answerIndex >= currentNode.options.length) {
      return {
        success: false,
        newState: null,
        error: 'Invalid answer index.',
      };
    }

    const selectedOption = currentNode.options[answerIndex];
    const nextNodeId = selectedOption.nextNodeId;
    const nextNode = currentCase.nodes[nextNodeId];

    // 记录路径
    const pathRecord: PathRecord = {
      nodeId: this.currentState.currentNodeId,
      optionId: selectedOption.id,
      timestamp: Date.now(),
      wasOptimal: selectedOption.isOptimal ?? false,
    };
    this.pathHistory.push(pathRecord);

    // 更新状态
    const newState: TreeState = {
      ...this.currentState,
      currentNodeId: nextNodeId,
      pathHistory: [...this.currentState.pathHistory, nextNodeId],
      score: this.currentState.score + (selectedOption.isOptimal ? 1 : 0),
      isCompleted: nextNode.type === 'ending',
    };

    this.currentState = newState;

    return {
      success: true,
      newState,
    };
  }

  /**
   * 获取当前路径历史
   */
  public getHistory(): PathRecord[] {
    return [...this.pathHistory];
  }

  /**
   * 获取当前分数
   */
  public getScore(): number {
    return this.currentState?.score ?? 0;
  }

  /**
   * 获取最优分数
   */
  public getOptimalScore(): number {
    return this.currentState?.optimalScore ?? 0;
  }

  /**
   * 获取当前状态
   */
  public getCurrentState(): TreeState | null {
    return this.currentState;
  }

  /**
   * 获取当前节点
   */
  public getCurrentNode(): TreeNode | null {
    if (!this.currentState) return null;
    const currentCase = this.cases[this.currentState.currentCaseId];
    return currentCase.nodes[this.currentState.currentNodeId] || null;
  }

  /**
   * 获取当前节点的可用选项
   */
  public getAvailableOptions(): Option[] {
    const currentNode = this.getCurrentNode();
    return currentNode?.options || [];
  }

  /**
   * 获取当前节点的选项数量
   */
  public getOptionCount(): number {
    return this.getAvailableOptions().length;
  }

  /**
   * 重置引擎
   */
  public reset(): void {
    this.currentState = null;
    this.pathHistory = [];
  }

  /**
   * 检查案例是否已完成
   */
  public isCompleted(): boolean {
    return this.currentState?.isCompleted ?? false;
  }

  /**
   * 获取最终诊断结果
   */
  public getFinalDiagnosis(): { ending: Ending; diagnosis: Diagnosis } | null {
    if (!this.currentState) return null;
    const currentCase = this.cases[this.currentState.currentCaseId];
    const currentNode = currentCase.nodes[this.currentState.currentNodeId];

    if (currentNode?.type !== 'ending' || !currentNode.ending) {
      return null;
    }

    return {
      ending: currentNode.ending,
      diagnosis: currentNode.ending.finalDiagnosis,
    };
  }

  /**
   * 计算案例的最优分数（全选最优路径的得分）
   */
  private calculateOptimalScore(caseData: Case): number {
    let score = 0;
    let currentNodeId = caseData.rootNodeId;
    const visited = new Set<string>();

    while (currentNodeId) {
      if (visited.has(currentNodeId)) break;
      visited.add(currentNodeId);

      const node = caseData.nodes[currentNodeId];
      if (!node || !node.options) break;

      // 找到最优选项
      const optimalOption = node.options.find((o) => o.isOptimal);
      if (!optimalOption) break;

      score += 1;
      currentNodeId = optimalOption.nextNodeId;
    }

    return score;
  }

  /**
   * 获取专家路径（最优路径）
   */
  public getExpertPath(): string[] {
    const caseData = this.currentState ? this.cases[this.currentState.currentCaseId] : null;
    if (!caseData) return [];

    const path: string[] = [];
    let currentNodeId = caseData.rootNodeId;
    const visited = new Set<string>();

    while (currentNodeId) {
      if (visited.has(currentNodeId)) break;
      visited.add(currentNodeId);

      const node = caseData.nodes[currentNodeId];
      if (!node || !node.options) break;

      const optimalOption = node.options.find((o) => o.isOptimal);
      if (!optimalOption) break;

      path.push(optimalOption.id);
      currentNodeId = optimalOption.nextNodeId;
    }

    return path;
  }

  /**
   * 获取用户路径与专家路径的对比
   */
  public getExpertComparison(): {
    userPath: string[];
    expertPath: string[];
    matches: number;
    total: number;
  } {
    const userPath = this.pathHistory
      .filter((p) => p.optionId)
      .map((p) => p.optionId);
    const expertPath = this.getExpertPath();

    let matches = 0;
    const minLen = Math.min(userPath.length, expertPath.length);
    for (let i = 0; i < minLen; i++) {
      if (userPath[i] === expertPath[i]) {
        matches++;
      }
    }

    return {
      userPath,
      expertPath,
      matches,
      total: expertPath.length,
    };
  }

  /**
   * 检查是否可以返回上一步
   */
  public canGoBack(): boolean {
    return this.pathHistory.length > 1;
  }

  /**
   * 返回上一步（可选功能）
   */
  public goBack(): boolean {
    if (!this.canGoBack()) return false;

    // 移除最后一步
    this.pathHistory = this.pathHistory.slice(0, -1);

    // 重建状态
    const newPathHistory = this.pathHistory.map((p) => p.nodeId);

    this.currentState = {
      ...this.currentState!,
      currentNodeId: this.pathHistory[this.pathHistory.length - 1].nodeId,
      pathHistory: newPathHistory,
      score: this.pathHistory.filter((p) => p.wasOptimal).length,
      isCompleted: false,
    };

    return true;
  }
}

export default DecisionTreeEngine;
