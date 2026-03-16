/**
 * Navigation Integration Tests
 *
 * These tests verify the complete navigation flow through the application,
 * from case library selection to decision tree traversal and ending screens.
 *
 * Note: These are unit/integration tests for the DecisionTreeEngine.
 * For full E2E testing with React components, use Playwright or manual testing.
 */

import { describe, it, expect, beforeEach } from 'vitest';

// Import types
import { DecisionTreeEngine } from '../logic/decisionTreeEngine';
import { Case } from '../types/case';

// Mock localStorage
beforeEach(() => {
  const mockLocalStorage = (() => {
    let store: Record<string, string> = {};
    return {
      getItem: (key: string) => store[key] || null,
      setItem: (key: string, value: string) => {
        store[key] = value.toString();
      },
      removeItem: (key: string) => {
        delete store[key];
      },
      clear: () => {
        store = {};
      },
    };
  })();
  Object.defineProperty(window, 'localStorage', {
    value: mockLocalStorage,
  });
});

// Mock window.matchMedia
beforeEach(() => {
  Object.defineProperty(window, 'matchMedia', {
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }),
  });
});

// Mock localStorage for persistence tests
beforeEach(() => {
  const mockLocalStorage = (() => {
    let store: Record<string, string> = {};
    return {
      getItem: (key: string) => store[key] || null,
      setItem: (key: string, value: string) => {
        store[key] = value.toString();
      },
      removeItem: (key: string) => {
        delete store[key];
      },
      clear: () => {
        store = {};
      },
    };
  })();
  Object.defineProperty(window, 'localStorage', {
    value: mockLocalStorage,
  });
});

// Mock window.matchMedia for responsive tests
beforeEach(() => {
  Object.defineProperty(window, 'matchMedia', {
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    }),
  });
});

// Define mock case data for testing
const mockCase: Case = {
  id: 'test-mock-case',
  title: 'Test Case: Chest Pain',
  description: 'Test case for integration testing navigation flow',
  difficulty: 'intermediate',
  specialty: 'Cardiology',
  estimatedTimeMinutes: 15,
  rootNodeId: 'dp-1',
  nodes: {
    'dp-1': {
      id: 'dp-1',
      type: 'decision',
      decisionPoint: {
        id: 'dp-1',
        title: '主诉：胸痛',
        description: '患者主诉胸痛',
        patientHistory: '无特殊病史',
        physicalExam: '心肺听诊无明显异常',
        vitalSigns: { temperature: '36.5C', bp: '120/80' },
        symptoms: [{ id: 'sym-1', name: '胸痛', description: '压榨性疼痛' }],
      },
      options: [
        {
          id: 'opt-1',
          text: '考虑心绞痛，进行心电图检查',
          nextNodeId: 'dp-2',
          explanation: '心绞痛是胸痛的常见原因之一',
          clinicalReasoning: '典型的心绞痛表现为压榨性胸痛',
          isOptimal: true,
        },
        {
          id: 'opt-2',
          text: '考虑胃食管反流病，建议改变饮食习惯',
          nextNodeId: 'dp-2',
          explanation: '胃食管反流也可引起胸痛',
          clinicalReasoning: '需要与心源性胸痛鉴别',
          isOptimal: false,
        },
        {
          id: 'opt-3',
          text: '考虑肺栓塞，立即进行D-二聚体检测',
          nextNodeId: 'ending-1',
          explanation: '肺栓塞是致命性胸痛原因之一',
          clinicalReasoning: '高风险患者需要紧急评估',
          isOptimal: false,
        },
      ],
    },
    'dp-2': {
      id: 'dp-2',
      type: 'decision',
      decisionPoint: {
        id: 'dp-2',
        title: '进一步评估',
        description: '等待检查结果',
        patientHistory: '无',
        physicalExam: '无',
        vitalSigns: {},
        symptoms: [],
      },
      options: [
        {
          id: 'opt-4',
          text: '心电图正常，考虑肌肉骨骼原因',
          nextNodeId: 'ending-1',
          explanation: '多数胸痛为非心源性',
          clinicalReasoning: '约90%胸痛为非心源性',
          isOptimal: true,
        },
      ],
    },
    'ending-1': {
      id: 'ending-1',
      type: 'ending',
      ending: {
        id: 'end-1',
        type: 'partial',
        title: '诊断完成',
        finalDiagnosis: { id: 'diag-1', name: '胸痛待查', icdCode: 'R07.9' },
        treatmentPlan: '对症治疗，定期随访',
        reasoning: '基于现有临床信息',
        missedDiagnoses: [],
        complications: [],
      },
    },
  },
  expertPath: ['opt-1', 'opt-4'],
};

describe('Navigation Integration Tests', () => {
  describe('DecisionTreeEngine Integration', () => {
    let engine: DecisionTreeEngine;

    beforeEach(() => {
      engine = new DecisionTreeEngine({ 'test-case': mockCase });
    });

    it('should initialize a case successfully', () => {
      const result = engine.initializeCase('test-case');
      expect(result).toBe(true);
      expect(engine.getCurrentState()).not.toBeNull();
      expect(engine.getCurrentState()?.currentNodeId).toBe('dp-1');
    });

    it('should navigate through decision points', () => {
      engine.initializeCase('test-case');

      // First navigation
      const result1 = engine.navigate(0); // Select optimal option
      expect(result1.success).toBe(true);
      expect(result1.newState?.currentNodeId).toBe('dp-2');
      expect(result1.newState?.score).toBe(1);

      // Second navigation
      const result2 = engine.navigate(0);
      expect(result2.success).toBe(true);
      expect(result2.newState?.currentNodeId).toBe('ending-1');
      expect(result2.newState?.isCompleted).toBe(true);
    });

    it('should track path history correctly', () => {
      engine.initializeCase('test-case');

      engine.navigate(0); // dp-1 -> dp-2
      engine.navigate(0); // dp-2 -> ending-1

      const history = engine.getHistory();
      expect(history).toHaveLength(3); // Start + 2 decisions
      expect(history[0].nodeId).toBe('dp-1');
      expect(history[1].nodeId).toBe('dp-1');
      expect(history[2].nodeId).toBe('dp-2');
    });

    it('should calculate correct optimal score', () => {
      engine.initializeCase('test-case');
      const optimalScore = engine.getOptimalScore();
      expect(optimalScore).toBe(2); // Two decision points
    });

    it('should handle invalid case ID', () => {
      const result = engine.initializeCase('non-existent-case');
      expect(result).toBe(false);
      expect(engine.getCurrentState()).toBeNull();
    });

    it('should provide expert path comparison', () => {
      engine.initializeCase('test-case');
      engine.navigate(0);
      engine.navigate(0);

      const comparison = engine.getExpertComparison();
      expect(comparison.userPath).toEqual(['opt-1', 'opt-4']);
      expect(comparison.expertPath).toEqual(['opt-1', 'opt-4']);
      expect(comparison.matches).toBe(2);
    });

    it('should allow case reset', () => {
      engine.initializeCase('test-case');
      engine.navigate(0);
      expect(engine.getCurrentState()).not.toBeNull();

      engine.reset();
      expect(engine.getCurrentState()).toBeNull();
      expect(engine.getHistory()).toHaveLength(0);
    });

    it('should support goBack functionality', () => {
      engine.initializeCase('test-case');
      engine.navigate(0); // To dp-2
      const currentStateAfterFirst = engine.getCurrentState();

      engine.goBack(); // Back to dp-1
      const currentStateAfterBack = engine.getCurrentState();

      expect(currentStateAfterBack?.currentNodeId).toBe('dp-1');
      expect(currentStateAfterFirst?.currentNodeId).toBe('dp-2');
    });

    it('should track non-optimal path scoring', () => {
      engine.initializeCase('test-case');

      // Take non-optimal first option
      engine.navigate(1); // opt-2 (non-optimal)
      expect(engine.getScore()).toBe(0);

      // Then take optimal option
      engine.navigate(0); // opt-4 (optimal from dp-2)
      expect(engine.getScore()).toBe(1);
    });
  });

  describe('Expert Path Logic', () => {
    it('should generate correct expert path for mock case', () => {
      const engine = new DecisionTreeEngine({ 'test-case': mockCase });
      engine.initializeCase('test-case');

      const expertPath = engine.getExpertPath();
      expect(expertPath).toEqual(['opt-1', 'opt-4']);
    });

    it('should handle case where single decision node', () => {
      const singleNodeCase: Case = {
        id: 'single-node',
        title: 'Single Node Case',
        description: 'Direct to ending',
        difficulty: 'beginner',
        specialty: 'Test',
        estimatedTimeMinutes: 5,
        rootNodeId: 'ending-1',
        nodes: {
          'ending-1': {
            id: 'ending-1',
            type: 'ending',
            ending: {
              id: 'end-1',
              type: 'correct',
              title: 'Completed',
              finalDiagnosis: { id: 'diag-1', name: 'Diagnosis' },
              treatmentPlan: 'Treatment',
              reasoning: 'Direct',
              missedDiagnoses: [],
              complications: [],
            },
          },
        },
        expertPath: [],
      };

      const engine = new DecisionTreeEngine({ 'single': singleNodeCase });
      const result = engine.initializeCase('single');
      expect(result).toBe(true);
      expect(engine.isCompleted()).toBe(true);
    });
  });

  describe('Edge Cases', () => {
    it('should handle case with no options at decision node', () => {
      const noOptionsCase: Case = {
        id: 'no-options',
        title: 'No Options',
        description: 'Test',
        difficulty: 'beginner',
        specialty: 'Test',
        estimatedTimeMinutes: 1,
        rootNodeId: 'dp-1',
        nodes: {
          'dp-1': {
            id: 'dp-1',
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
        expertPath: [],
      };

      const engine = new DecisionTreeEngine({ 'empty': noOptionsCase });
      engine.initializeCase('empty');
      expect(engine.getAvailableOptions()).toHaveLength(0);
    });

    it('should handle empty case library', () => {
      const engine = new DecisionTreeEngine({});
      const result = engine.initializeCase('non-existent');
      expect(result).toBe(false);
    });

    it('should handle goBack with only one step', () => {
      const singleStepCase: Case = {
        id: 'single-step',
        title: 'Single Step',
        description: 'Test',
        difficulty: 'beginner',
        specialty: 'Test',
        estimatedTimeMinutes: 1,
        rootNodeId: 'ending-1',
        nodes: {
          'ending-1': {
            id: 'ending-1',
            type: 'ending',
            ending: {
              id: 'end-1',
              type: 'correct',
              title: 'Done',
              finalDiagnosis: { id: 'diag-1', name: 'Diagnosis' },
              treatmentPlan: 'Treatment',
              reasoning: 'Done',
              missedDiagnoses: [],
              complications: [],
            },
          },
        },
        expertPath: [],
      };

      const engine = new DecisionTreeEngine({ 'single': singleStepCase });
      engine.initializeCase('single');
      expect(engine.canGoBack()).toBe(false);
    });
  });

  describe('Navigation Flow Verification', () => {
    it('should verify complete navigation flow for 2-step case', () => {
      const engine = new DecisionTreeEngine({ 'test-case': mockCase });

      // Step 1: Initialize
      expect(engine.initializeCase('test-case')).toBe(true);

      // Step 2: Verify initial state
      const state1 = engine.getCurrentState();
      expect(state1?.currentNodeId).toBe('dp-1');
      expect(state1?.score).toBe(0);
      expect(state1?.pathHistory).toEqual(['dp-1']);

      // Step 3: First decision
      const result1 = engine.navigate(0);
      expect(result1.success).toBe(true);

      // Step 4: Verify intermediate state
      const state2 = engine.getCurrentState();
      expect(state2?.currentNodeId).toBe('dp-2');
      expect(state2?.score).toBe(1);
      expect(state2?.pathHistory).toEqual(['dp-1', 'dp-2']);

      // Step 5: Second decision
      const result2 = engine.navigate(0);
      expect(result2.success).toBe(true);

      // Step 6: Verify completion state
      const state3 = engine.getCurrentState();
      expect(state3?.currentNodeId).toBe('ending-1');
      expect(state3?.isCompleted).toBe(true);
      expect(state3?.pathHistory).toEqual(['dp-1', 'dp-2', 'ending-1']);
    });

    it('should verify score calculation along different paths', () => {
      const engine = new DecisionTreeEngine({ 'test-case': mockCase });

      // Path A: Optimal => Optimal
      engine.initializeCase('test-case');
      engine.navigate(0); // +1
      engine.navigate(0); // +1
      expect(engine.getScore()).toBe(2);

      // Path B: Non-optimal => Optimal
      engine.initializeCase('test-case');
      engine.navigate(1); // +0
      engine.navigate(0); // +1
      expect(engine.getScore()).toBe(1);

      // Path C: Non-optimal => Non-optimal (at different node)
      engine.initializeCase('test-case');
      engine.navigate(2); // +0 (goes directly to ending)
      expect(engine.getScore()).toBe(0);
      expect(engine.isCompleted()).toBe(true);
    });
  });
});
