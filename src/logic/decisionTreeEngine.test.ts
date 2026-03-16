import { describe, it, expect, beforeEach } from 'vitest';
import DecisionTreeEngine from './decisionTreeEngine';
import { Case } from '../types/case';

// 模拟案例数据
const mockCase: Case = {
  id: 'test-case-001',
  title: '测试案例：头痛患者',
  description: '用于测试决策树引擎',
  difficulty: 'beginner',
  specialty: '神经内科',
  estimatedTimeMinutes: 10,
  rootNodeId: 'node-1',
  nodes: {
    'node-1': {
      id: 'node-1',
      type: 'decision',
      decisionPoint: {
        id: 'dp-1',
        title: '主诉：头痛',
        description: '患者主诉头痛',
        patientHistory: '无特殊病史',
        physicalExam: '神经系统查体正常',
        vitalSigns: { temperature: '36.8C' },
        symptoms: [],
      },
      options: [
        {
          id: 'opt-1',
          text: '选择方案A（最优）',
          nextNodeId: 'node-2',
          explanation: '这是最优方案',
          clinicalReasoning: '基于指南推荐',
          isOptimal: true,
        },
        {
          id: 'opt-2',
          text: '选择方案B（非最优）',
          nextNodeId: 'node-3',
          explanation: '这是备选方案',
          clinicalReasoning: '在特定情况下使用',
          isOptimal: false,
        },
      ],
    },
    'node-2': {
      id: 'node-2',
      type: 'decision',
      decisionPoint: {
        id: 'dp-2',
        title: '进一步评估',
        description: '需要进一步评估',
        patientHistory: '无',
        physicalExam: '无',
        vitalSigns: {},
        symptoms: [],
      },
      options: [
        {
          id: 'opt-3',
          text: '继续最优路径',
          nextNodeId: 'node-4',
          explanation: '继续最优路径',
          clinicalReasoning: '标准流程',
          isOptimal: true,
        },
      ],
    },
    'node-3': {
      id: 'node-3',
      type: 'ending',
      ending: {
        id: 'end-1',
        type: 'incorrect',
        title: '诊断错误',
        finalDiagnosis: { id: 'diag-1', name: '错误诊断' },
        treatmentPlan: '错误的治疗',
        reasoning: '误诊',
        missedDiagnoses: [],
        complications: [],
      },
    },
    'node-4': {
      id: 'node-4',
      type: 'ending',
      ending: {
        id: 'end-2',
        type: 'correct',
        title: '诊断正确',
        finalDiagnosis: { id: 'diag-2', name: '正确诊断' },
        treatmentPlan: '正确治疗',
        reasoning: '正确诊断',
        missedDiagnoses: [],
        complications: [],
      },
    },
  },
};

// 模拟案例数据 - 只有一个决策点，无法继续
const mockSingleStepCase: Case = {
  id: 'single-step-case',
  title: '单步测试案例',
  description: '只有一个决策点的案例',
  difficulty: 'beginner',
  specialty: '测试',
  estimatedTimeMinutes: 1,
  rootNodeId: 'node-1',
  nodes: {
    'node-1': {
      id: 'node-1',
      type: 'ending',
      ending: {
        id: 'end-1',
        type: 'correct',
        title: '直接结束',
        finalDiagnosis: { id: 'diag-1', name: '诊断' },
        treatmentPlan: '治疗',
        reasoning: '直接',
        missedDiagnoses: [],
        complications: [],
      },
    },
  },
};

describe('DecisionTreeEngine', () => {
  let engine: DecisionTreeEngine;
  const mockCases = { 'test-case-001': mockCase };

  beforeEach(() => {
    engine = new DecisionTreeEngine(mockCases);
  });

  describe('initializeCase', () => {
    it('should initialize a valid case', () => {
      const result = engine.initializeCase('test-case-001');
      expect(result).toBe(true);
      expect(engine.getCurrentState()).not.toBeNull();
      expect(engine.getCurrentState()?.currentNodeId).toBe('node-1');
      expect(engine.getCurrentState()?.pathHistory).toEqual(['node-1']);
      expect(engine.getCurrentState()?.currentCaseId).toBe('test-case-001');
      expect(engine.getCurrentState()?.score).toBe(0);
      expect(engine.getCurrentState()?.isCompleted).toBe(false);
    });

    it('should return false for invalid case ID', () => {
      const result = engine.initializeCase('invalid-case-id');
      expect(result).toBe(false);
      expect(engine.getCurrentState()).toBeNull();
    });

    it('should reset previous state when initializing new case', () => {
      engine.initializeCase('test-case-001');
      engine.navigate(0); // Make a move

      engine.initializeCase('test-case-001'); // Re-initialize

      expect(engine.getHistory()).toHaveLength(1);
      expect(engine.getHistory()[0].optionId).toBe('');
    });
  });

  describe('navigate', () => {
    beforeEach(() => {
      engine.initializeCase('test-case-001');
    });

    it('should navigate to next node with valid option index', () => {
      const result = engine.navigate(0); // Choose optimal option
      expect(result.success).toBe(true);
      expect(result.newState).not.toBeNull();
      expect(result.newState?.currentNodeId).toBe('node-2');
      expect(result.newState?.score).toBe(1); // Optimal option
      expect(result.newState?.pathHistory).toEqual(['node-1', 'node-2']);
    });

    it('should handle non-optimal option', () => {
      const result = engine.navigate(1); // Choose non-optimal option
      expect(result.success).toBe(true);
      expect(result.newState?.score).toBe(0); // Non-optimal option
      expect(result.newState?.currentNodeId).toBe('node-3');
    });

    it('should return error when no case is initialized', () => {
      const newEngine = new DecisionTreeEngine({});
      const result = newEngine.navigate(0);
      expect(result.success).toBe(false);
      expect(result.error).toBe('No case initialized. Call initializeCase first.');
    });

    it('should return error for invalid option index', () => {
      const result = engine.navigate(99); // Invalid index
      expect(result.success).toBe(false);
      expect(result.error).toBe('Invalid answer index.');
    });

    it('should record path history correctly', () => {
      engine.navigate(0); // node-1 -> node-2
      engine.navigate(0); // node-2 -> node-4

      const history = engine.getHistory();
      expect(history).toHaveLength(3); // Start + 2 moves
      expect(history[0].nodeId).toBe('node-1');
      expect(history[1].nodeId).toBe('node-1');
      expect(history[1].optionId).toBe('opt-1');
      expect(history[2].nodeId).toBe('node-2');
      expect(history[2].optionId).toBe('opt-3');
    });

    it('should mark case as completed when reaching ending', () => {
      engine.navigate(0); // node-1 -> node-2
      const result = engine.navigate(0); // node-2 -> node-4 (ending)

      expect(result.newState?.isCompleted).toBe(true);
    });
  });

  describe('getScore and getOptimalScore', () => {
    beforeEach(() => {
      engine.initializeCase('test-case-001');
    });

    it('should return correct score for optimal path', () => {
      engine.navigate(0); // node-1 -> node-2 (score: 1)
      engine.navigate(0); // node-2 -> node-4 (score: 2)

      expect(engine.getScore()).toBe(2);
      expect(engine.getOptimalScore()).toBe(2);
    });

    it('should return correct score for suboptimal path', () => {
      engine.navigate(1); // node-1 -> node-3 (score: 0)

      expect(engine.getScore()).toBe(0);
      expect(engine.getOptimalScore()).toBe(2);
    });
  });

  describe('getFinalDiagnosis', () => {
    beforeEach(() => {
      engine.initializeCase('test-case-001');
      engine.navigate(0);
      engine.navigate(0); // Reach ending
    });

    it('should return diagnosis when at ending node', () => {
      const diagnosis = engine.getFinalDiagnosis();
      expect(diagnosis).not.toBeNull();
      expect(diagnosis?.ending.id).toBe('end-2');
      expect(diagnosis?.ending.type).toBe('correct');
      expect(diagnosis?.diagnosis.name).toBe('正确诊断');
    });

    it('should return null when not at ending', () => {
      engine.initializeCase('test-case-001');
      const diagnosis = engine.getFinalDiagnosis();
      expect(diagnosis).toBeNull();
    });
  });

  describe('getAvailableOptions', () => {
    beforeEach(() => {
      engine.initializeCase('test-case-001');
    });

    it('should return options for current node', () => {
      const options = engine.getAvailableOptions();
      expect(options).toHaveLength(2);
      expect(options[0].id).toBe('opt-1');
      expect(options[1].id).toBe('opt-2');
    });

    it('should return empty array when no options', () => {
      engine.navigate(0);
      engine.navigate(0); // At ending
      const options = engine.getAvailableOptions();
      expect(options).toHaveLength(0);
    });
  });

  describe('getExpertPath', () => {
    beforeEach(() => {
      engine.initializeCase('test-case-001');
    });

    it('should return expert path options', () => {
      const expertPath = engine.getExpertPath();
      expect(expertPath).toEqual(['opt-1', 'opt-3']);
    });
  });

  describe('getExpertComparison', () => {
    beforeEach(() => {
      engine.initializeCase('test-case-001');
    });

    it('should show full match for expert path', () => {
      engine.navigate(0);
      engine.navigate(0);

      const comparison = engine.getExpertComparison();
      expect(comparison.userPath).toEqual(['opt-1', 'opt-3']);
      expect(comparison.expertPath).toEqual(['opt-1', 'opt-3']);
      expect(comparison.matches).toBe(2);
      expect(comparison.total).toBe(2);
    });

    it('should show mismatch for non-expert path', () => {
      engine.navigate(1); // Non-optimal

      const comparison = engine.getExpertComparison();
      expect(comparison.matches).toBe(0);
      expect(comparison.total).toBe(2);
    });
  });

  describe('reset', () => {
    it('should reset all state', () => {
      engine.initializeCase('test-case-001');
      engine.navigate(0);
      engine.reset();

      expect(engine.getCurrentState()).toBeNull();
      expect(engine.getHistory()).toHaveLength(0);
      expect(engine.getScore()).toBe(0);
    });
  });

  describe('isCompleted', () => {
    it('should return false for incomplete case', () => {
      engine.initializeCase('test-case-001');
      expect(engine.isCompleted()).toBe(false);
    });

    it('should return true for completed case', () => {
      engine.initializeCase('test-case-001');
      engine.navigate(0);
      engine.navigate(0);
      expect(engine.isCompleted()).toBe(true);
    });
  });

  describe('calculateOptimalScore', () => {
    it('should calculate optimal score correctly', () => {
      const newEngine = new DecisionTreeEngine(mockCases);
      // Access private method via type assertion
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const calculateOptimalScore = (newEngine as any).calculateOptimalScore;
      const score = calculateOptimalScore(mockCase);
      expect(score).toBe(2);
    });
  });

  describe('edge cases', () => {
    it('should handle case where root node is ending', () => {
      const singleStepEngine = new DecisionTreeEngine({
        'single-step': mockSingleStepCase,
      });
      const result = singleStepEngine.initializeCase('single-step');
      expect(result).toBe(true);
      expect(singleStepEngine.isCompleted()).toBe(true);
      expect(singleStepEngine.getCurrentNode()?.type).toBe('ending');
    });

    it('should handle empty options array', () => {
      const emptyOptionsCase: Case = {
        id: 'empty-options-case',
        title: 'Empty Options',
        description: 'Test',
        difficulty: 'beginner',
        specialty: 'Test',
        estimatedTimeMinutes: 1,
        rootNodeId: 'node-1',
        nodes: {
          'node-1': {
            id: 'node-1',
            type: 'decision',
            decisionPoint: {
              id: 'dp-1',
              title: 'Test',
              description: 'Test',
              patientHistory: '',
              physicalExam: '',
              vitalSigns: {},
              symptoms: [],
            },
            options: [],
          },
        },
      };

      const engine = new DecisionTreeEngine({ 'empty': emptyOptionsCase });
      engine.initializeCase('empty');

      const options = engine.getAvailableOptions();
      expect(options).toHaveLength(0);
    });
  });
});
