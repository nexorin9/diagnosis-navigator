/**
 * 工具：Task 2 - 核心逻辑：创建决策树数据模型和 TypeScript 接口
 */

/**
 * 症状/体征
 */
export interface Symptom {
  id: string;
  name: string;
  description?: string;
}

/**
 * 诊断选项
 */
export interface Diagnosis {
  id: string;
  name: string;
  icdCode?: string;
}

/**
 * 临床决策点
 */
export interface DecisionPoint {
  id: string;
  title: string;
  description: string;
  patientHistory?: string;
  physicalExam?: string;
  vitalSigns?: Record<string, string | number>;
  symptoms: Symptom[];
}

/**
 * 决策选项
 */
export interface Option {
  id: string;
  text: string;
  nextNodeId: string;
  explanation: string;
  clinicalReasoning: string;
  isOptimal?: boolean;
}

/**
 * 决策树节点
 */
export interface TreeNode {
  id: string;
  type: 'decision' | 'diagnosis' | 'ending';
  decisionPoint?: DecisionPoint;
  options?: Option[];
  diagnosis?: Diagnosis;
  ending?: Ending;
}

/**
 * 结局类型
 */
export interface Ending {
  id: string;
  type: 'correct' | 'incorrect' | 'partial' | 'incomplete';
  title: string;
  finalDiagnosis: Diagnosis;
  treatmentPlan: string;
  reasoning: string;
  missedDiagnoses?: Diagnosis[];
  complications?: string[];
}

/**
 * 患者案例
 */
export interface Case {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'expert';
  specialty: string;
  estimatedTimeMinutes: number;
  rootNodeId: string;
  nodes: Record<string, TreeNode>;
  expertPath?: string[];
}

/**
 * 病例库
 */
export interface CaseLibrary {
  cases: Case[];
}
