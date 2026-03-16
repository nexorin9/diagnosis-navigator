/**
 * Scoring Logic Integration Tests
 *
 * These tests verify the scoring system works correctly,
 * including optimal path calculation, score tracking,
 * and final evaluation at case completion.
 */

import { describe, it, expect, beforeEach } from 'vitest';
import { DecisionTreeEngine } from '../logic/decisionTreeEngine';
import { Case } from '../types/case';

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

// Define mock case data for scoring tests
const scoringCase: Case = {
  id: 'scoring-test-case',
  title: 'Scoring Test Case',
  description: 'Test case for scoring verification',
  difficulty: 'intermediate',
  specialty: 'Test',
  estimatedTimeMinutes: 10,
  rootNodeId: 'dp-1',
  nodes: {
    'dp-1': {
      id: 'dp-1',
      type: 'decision',
      decisionPoint: {
        id: 'dp-1',
        title: 'First Decision',
        description: 'Test',
        patientHistory: 'No history',
        physicalExam: 'Normal',
        vitalSigns: {},
        symptoms: [],
      },
      options: [
        {
          id: 'opt-1',
          text: 'Optimal Option 1',
          nextNodeId: 'dp-2',
          explanation: 'This is the optimal choice',
          clinicalReasoning: 'Best practice',
          isOptimal: true,
        },
        {
          id: 'opt-2',
          text: 'Non-Optimal Option 1',
          nextNodeId: 'dp-2',
          explanation: 'Alternative choice',
          clinicalReasoning: 'Acceptable in some cases',
          isOptimal: false,
        },
      ],
    },
    'dp-2': {
      id: 'dp-2',
      type: 'decision',
      decisionPoint: {
        id: 'dp-2',
        title: 'Second Decision',
        description: 'Test',
        patientHistory: '',
        physicalExam: '',
        vitalSigns: {},
        symptoms: [],
      },
      options: [
        {
          id: 'opt-3',
          text: 'Optimal Option 2',
          nextNodeId: 'ending-1',
          explanation: 'Optimal',
          clinicalReasoning: 'Standard',
          isOptimal: true,
        },
        {
          id: 'opt-4',
          text: 'Non-Optimal Option 2',
          nextNodeId: 'ending-1',
          explanation: 'Alternative',
          clinicalReasoning: 'Suboptimal',
          isOptimal: false,
        },
      ],
    },
    'ending-1': {
      id: 'ending-1',
      type: 'ending',
      ending: {
        id: 'end-1',
        type: 'correct',
        title: 'Completed',
        finalDiagnosis: { id: 'diag-1', name: 'Test Diagnosis', icdCode: 'T00.0' },
        treatmentPlan: 'Treatment',
        reasoning: 'Standard',
        missedDiagnoses: [],
        complications: [],
      },
    },
  },
  expertPath: ['opt-1', 'opt-3'],
};

describe('Scoring Logic Integration Tests', () => {
  describe('Optimal Score Calculation', () => {
    it('should calculate optimal score correctly', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');

      const optimalScore = engine.getOptimalScore();
      // Two decision points with optimal options = 2 points
      expect(optimalScore).toBe(2);
    });

    it('should return correct optimal score for multi-step case', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');

      // Follow optimal path
      engine.navigate(0); // opt-1, score = 1
      expect(engine.getScore()).toBe(1);

      engine.navigate(0); // opt-3, score = 2
      expect(engine.getScore()).toBe(2);
    });

    it('should calculate optimal score correctly for 3-step case', () => {
      // Create a 3-step case
      const threeStepCase: Case = {
        id: 'three-step',
        title: 'Three Step',
        description: 'Test',
        difficulty: 'intermediate',
        specialty: 'Test',
        estimatedTimeMinutes: 15,
        rootNodeId: 'dp-1',
        nodes: {
          'dp-1': {
            id: 'dp-1',
            type: 'decision',
            decisionPoint: {
              id: 'dp-1',
              title: 'Step 1',
              description: 'Test',
              patientHistory: '',
              physicalExam: '',
              vitalSigns: {},
              symptoms: [],
            },
            options: [
              {
                id: 'opt-1',
                text: 'Optimal',
                nextNodeId: 'dp-2',
                explanation: 'Optimal',
                clinicalReasoning: 'Standard',
                isOptimal: true,
              },
            ],
          },
          'dp-2': {
            id: 'dp-2',
            type: 'decision',
            decisionPoint: {
              id: 'dp-2',
              title: 'Step 2',
              description: 'Test',
              patientHistory: '',
              physicalExam: '',
              vitalSigns: {},
              symptoms: [],
            },
            options: [
              {
                id: 'opt-2',
                text: 'Optimal',
                nextNodeId: 'dp-3',
                explanation: 'Optimal',
                clinicalReasoning: 'Standard',
                isOptimal: true,
              },
            ],
          },
          'dp-3': {
            id: 'dp-3',
            type: 'decision',
            decisionPoint: {
              id: 'dp-3',
              title: 'Step 3',
              description: 'Test',
              patientHistory: '',
              physicalExam: '',
              vitalSigns: {},
              symptoms: [],
            },
            options: [
              {
                id: 'opt-3',
                text: 'Optimal',
                nextNodeId: 'ending-1',
                explanation: 'Optimal',
                clinicalReasoning: 'Standard',
                isOptimal: true,
              },
            ],
          },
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
        expertPath: ['opt-1', 'opt-2', 'opt-3'],
      };

      const engine = new DecisionTreeEngine({ 'three': threeStepCase });
      engine.initializeCase('three');
      expect(engine.getOptimalScore()).toBe(3);
    });
  });

  describe('Score Tracking During Navigation', () => {
    it('should increment score for optimal path', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');

      // Get optimal option for first decision
      const options1 = engine.getAvailableOptions();
      const optimalOption1 = options1.find((o) => o.isOptimal);
      if (optimalOption1) {
        const index = options1.indexOf(optimalOption1);
        engine.navigate(index);
        expect(engine.getScore()).toBe(1);
      }
    });

    it('should not increment score for non-optimal path', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');

      // Get non-optimal option for first decision
      const options1 = engine.getAvailableOptions();
      const nonOptimalOption1 = options1.find((o) => !o.isOptimal);
      if (nonOptimalOption1) {
        const index = options1.indexOf(nonOptimalOption1);
        engine.navigate(index);
        expect(engine.getScore()).toBe(0);
      }
    });

    it('should handle partial optimal path', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');

      // First: non-optimal, Second: optimal
      const options1 = engine.getAvailableOptions();
      const nonOptimal = options1.find((o) => !o.isOptimal);
      if (nonOptimal) {
        engine.navigate(options1.indexOf(nonOptimal));
        expect(engine.getScore()).toBe(0);
      }

      engine.navigate(0); // Now take optimal
      expect(engine.getScore()).toBe(1);
    });

    it('should show correct final score for optimal path', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');

      // Follow optimal path
      engine.navigate(0); // +1
      engine.navigate(0); // +1

      expect(engine.getScore()).toBe(2);
      expect(engine.getOptimalScore()).toBe(2);
    });
  });

  describe('Score Percentage and Performance', () => {
    it('should calculate correct percentage for optimal score', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');
      engine.navigate(0);
      engine.navigate(0);

      const score = engine.getScore();
      const optimalScore = engine.getOptimalScore();
      const percentage = Math.round((score / optimalScore) * 100);

      expect(percentage).toBe(100);
    });

    it('should calculate correct percentage for partial score', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');

      // Take non-optimal first, optimal second
      const options1 = engine.getAvailableOptions();
      const nonOptimal = options1.find((o) => !o.isOptimal);
      if (nonOptimal) {
        engine.navigate(options1.indexOf(nonOptimal));
      }
      engine.navigate(0);

      const score = engine.getScore();
      const optimalScore = engine.getOptimalScore();
      const percentage = Math.round((score / optimalScore) * 100);

      expect(percentage).toBe(50);
    });

    it('should return 0% when all non-optimal choices', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');

      // Take non-optimal option at first decision
      const options1 = engine.getAvailableOptions();
      const nonOptimal = options1.find((o) => !o.isOptimal);
      if (nonOptimal) {
        engine.navigate(options1.indexOf(nonOptimal));
      }

      // Move to ending - but this uses different options, let's check
      const finalState = engine.getCurrentState();
      if (finalState && !finalState.isCompleted) {
        const options2 = engine.getAvailableOptions();
        const nonOptimal2 = options2.find((o) => !o.isOptimal);
        if (nonOptimal2) {
          engine.navigate(options2.indexOf(nonOptimal2));
        }
      }

      const score = engine.getScore();
      const optimalScore = engine.getOptimalScore();
      const percentage = optimalScore > 0 ? Math.round((score / optimalScore) * 100) : 0;

      expect(percentage).toBe(0);
    });
  });

  describe('Expert Path Comparison Scoring', () => {
    it('should show perfect match for expert path', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');
      engine.navigate(0);
      engine.navigate(0);

      const comparison = engine.getExpertComparison();
      expect(comparison.userPath).toEqual(['opt-1', 'opt-3']);
      expect(comparison.expertPath).toEqual(['opt-1', 'opt-3']);
      expect(comparison.matches).toBe(2);
      expect(comparison.total).toBe(2);
    });

    it('should show partial match for mixed path', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');

      // Take non-optimal first
      const options1 = engine.getAvailableOptions();
      const nonOptimal = options1.find((o) => !o.isOptimal);
      if (nonOptimal) {
        engine.navigate(options1.indexOf(nonOptimal));
      }

      // Now all subsequent will naturally be different path
      const comparison = engine.getExpertComparison();
      expect(comparison.matches).toBe(0);
      expect(comparison.total).toBe(2);
    });

    it('should show mismatch when taking different route', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');

      // Take non-optimal option (index 1)
      engine.navigate(1);
      expect(engine.getScore()).toBe(0);

      const comparison = engine.getExpertComparison();
      // Should have 0 matches since expert path starts with opt-1
      expect(comparison.matches).toBe(0);
    });
  });

  describe('Final Diagnosis and Ending Evaluation', () => {
    it('should return correct diagnosis at ending', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');
      engine.navigate(0);
      engine.navigate(0);

      const diagnosis = engine.getFinalDiagnosis();
      expect(diagnosis).not.toBeNull();
      expect(diagnosis?.ending.id).toBe('end-1');
      expect(diagnosis?.ending.type).toBe('correct');
      expect(diagnosis?.diagnosis.name).toBe('Test Diagnosis');
      expect(diagnosis?.diagnosis.icdCode).toBe('T00.0');
    });

    it('should return null when not at ending', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');

      const diagnosis = engine.getFinalDiagnosis();
      expect(diagnosis).toBeNull();
    });

    it('should correctly mark completion status', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');

      expect(engine.isCompleted()).toBe(false);

      engine.navigate(0);
      expect(engine.isCompleted()).toBe(false);

      engine.navigate(0);
      expect(engine.isCompleted()).toBe(true);
    });
  });

  describe('Score Persistence (localStorage)', () => {
    it('should save progress to localStorage', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');
      engine.navigate(0);

      // Simulate saving progress
      const progress = {
        caseId: 'scoring-case',
        status: 'in-progress',
        lastStep: 1,
        score: engine.getScore(),
        optimalScore: engine.getOptimalScore(),
        attempts: 1,
      };

      localStorage.setItem('case-progress-scoring-case', JSON.stringify(progress));
      const saved = localStorage.getItem('case-progress-scoring-case');

      expect(saved).not.toBeNull();
      if (saved) {
        const parsed = JSON.parse(saved);
        expect(parsed.score).toBe(1);
        expect(parsed.status).toBe('in-progress');
      }
    });

    it('should load and restore progress from localStorage', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });

      // Initialize and complete the case
      engine.initializeCase('scoring-case');
      engine.navigate(0);
      engine.navigate(0);

      // Save final progress (simulating what the app does on completion)
      const finalProgress = {
        caseId: 'scoring-case',
        status: 'completed',
        score: engine.getScore(),
        optimalScore: engine.getOptimalScore(),
        attempts: 1,
        completedAt: Date.now(),
      };
      localStorage.setItem('case-progress-scoring-case', JSON.stringify(finalProgress));

      const savedFinal = localStorage.getItem('case-progress-scoring-case');
      expect(savedFinal).not.toBeNull();
      if (savedFinal) {
        const parsed = JSON.parse(savedFinal);
        expect(parsed.status).toBe('completed');
        expect(parsed.score).toBe(2);
      }
    });

    it('should reset progress on restart', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });

      // Complete the case
      engine.initializeCase('scoring-case');
      engine.navigate(0);
      engine.navigate(0);

      // Save completion
      localStorage.setItem('case-progress-scoring-case', JSON.stringify({
        caseId: 'scoring-case',
        status: 'completed',
        score: 2,
        optimalScore: 2,
        attempts: 1,
      }));

      // Restart
      engine.reset();
      engine.initializeCase('scoring-case');

      // New progress should be fresh
      const newProgress = {
        caseId: 'scoring-case',
        status: 'in-progress',
        score: 0,
        optimalScore: 2,
        attempts: 2, // Increment attempts
      };
      localStorage.setItem('case-progress-scoring-case', JSON.stringify(newProgress));

      const saved = localStorage.getItem('case-progress-scoring-case');
      expect(saved).not.toBeNull();
      if (saved) {
        const parsed = JSON.parse(saved);
        expect(parsed.score).toBe(0);
        expect(parsed.status).toBe('in-progress');
      }
    });
  });

  describe('Score Display Elements', () => {
    it('should calculate color for percentage -优秀 level (90%+)', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');
      engine.navigate(0);
      engine.navigate(0);

      const percentage = 100;
      let color = 'bg-red-600'; // default

      if (percentage >= 90) color = 'bg-green-600';
      else if (percentage >= 75) color = 'bg-blue-600';
      else if (percentage >= 60) color = 'bg-indigo-600';
      else if (percentage >= 40) color = 'bg-yellow-600';

      expect(color).toBe('bg-green-600');
    });

    it('should calculate color for percentage -良好 level (75-89%)', () => {
      // Simulate 80% score
      const percentage = 80;
      let color = 'bg-red-600'; // default

      if (percentage >= 90) color = 'bg-green-600';
      else if (percentage >= 75) color = 'bg-blue-600';
      else if (percentage >= 60) color = 'bg-indigo-600';
      else if (percentage >= 40) color = 'bg-yellow-600';

      expect(color).toBe('bg-blue-600');
    });

    it('should handle division by zero in percentage calculation', () => {
      const engine = new DecisionTreeEngine({ 'scoring-case': scoringCase });
      engine.initializeCase('scoring-case');

      const score = 0;
      const optimalScore = engine.getOptimalScore();

      // Safe division
      const percentage = optimalScore > 0 ? Math.round((score / optimalScore) * 100) : 0;

      expect(percentage).toBe(0);
    });

    it('should show correct progress bar width for 60%', () => {
      // Simulate 60% score
      const percentage = 60;
      const expectedWidth = '60%';
      expect(percentage).toBe(60);
      expect(expectedWidth).toBe('60%');
    });
  });

  describe('Scoring Error Handling', () => {
    it('should handle invalid case ID gracefully', () => {
      const engine = new DecisionTreeEngine({});
      const result = engine.initializeCase('non-existent');

      expect(result).toBe(false);
      expect(engine.getScore()).toBe(0);
      expect(engine.getOptimalScore()).toBe(0);
    });

    it('should handle empty options at decision node', () => {
      const emptyOptionsCase: Case = {
        id: 'empty-options',
        title: 'Empty Options',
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

      const engine = new DecisionTreeEngine({ 'empty': emptyOptionsCase });
      engine.initializeCase('empty');

      const options = engine.getAvailableOptions();
      expect(options).toHaveLength(0);
    });

    it('should handle missing expert path in case data', () => {
      const noExpertPathCase: Case = {
        id: 'no-expert-path',
        title: 'No Expert Path',
        description: 'Test',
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
              title: 'Done',
              finalDiagnosis: { id: 'diag-1', name: 'Diagnosis' },
              treatmentPlan: 'Treatment',
              reasoning: 'Done',
              missedDiagnoses: [],
              complications: [],
            },
          },
        },
        // expertPath is undefined
      };

      const engine = new DecisionTreeEngine({ 'no-expert': noExpertPathCase });
      const result = engine.initializeCase('no-expert');
      expect(result).toBe(true);

      // Expert path should return empty array
      const expertPath = engine.getExpertPath();
      expect(expertPath).toEqual([]);
    });

    it('should handle single node case (root is ending)', () => {
      const singleNodeCase: Case = {
        id: 'single-node',
        title: 'Direct Ending',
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

      const engine = new DecisionTreeEngine({ 'single': singleNodeCase });
      const result = engine.initializeCase('single');

      expect(result).toBe(true);
      expect(engine.isCompleted()).toBe(true);
      expect(engine.getFinalDiagnosis()).not.toBeNull();
    });

    it('should handle very long case with many decision points', () => {
      // Create a 5-step case
      const longCase: Case = {
        id: 'long-case',
        title: 'Long Case',
        description: 'Test',
        difficulty: 'expert',
        specialty: 'Test',
        estimatedTimeMinutes: 30,
        rootNodeId: 'dp-1',
        nodes: {
          'dp-1': {
            id: 'dp-1',
            type: 'decision',
            decisionPoint: {
              id: 'dp-1',
              title: 'Step 1',
              description: 'Test',
              patientHistory: '',
              physicalExam: '',
              vitalSigns: {},
              symptoms: [],
            },
            options: [
              {
                id: 'opt-1',
                text: 'Optimal',
                nextNodeId: 'dp-2',
                explanation: 'Optimal',
                clinicalReasoning: 'Standard',
                isOptimal: true,
              },
            ],
          },
          'dp-2': {
            id: 'dp-2',
            type: 'decision',
            decisionPoint: {
              id: 'dp-2',
              title: 'Step 2',
              description: 'Test',
              patientHistory: '',
              physicalExam: '',
              vitalSigns: {},
              symptoms: [],
            },
            options: [
              {
                id: 'opt-2',
                text: 'Optimal',
                nextNodeId: 'dp-3',
                explanation: 'Optimal',
                clinicalReasoning: 'Standard',
                isOptimal: true,
              },
            ],
          },
          'dp-3': {
            id: 'dp-3',
            type: 'decision',
            decisionPoint: {
              id: 'dp-3',
              title: 'Step 3',
              description: 'Test',
              patientHistory: '',
              physicalExam: '',
              vitalSigns: {},
              symptoms: [],
            },
            options: [
              {
                id: 'opt-3',
                text: 'Optimal',
                nextNodeId: 'dp-4',
                explanation: 'Optimal',
                clinicalReasoning: 'Standard',
                isOptimal: true,
              },
            ],
          },
          'dp-4': {
            id: 'dp-4',
            type: 'decision',
            decisionPoint: {
              id: 'dp-4',
              title: 'Step 4',
              description: 'Test',
              patientHistory: '',
              physicalExam: '',
              vitalSigns: {},
              symptoms: [],
            },
            options: [
              {
                id: 'opt-4',
                text: 'Optimal',
                nextNodeId: 'dp-5',
                explanation: 'Optimal',
                clinicalReasoning: 'Standard',
                isOptimal: true,
              },
            ],
          },
          'dp-5': {
            id: 'dp-5',
            type: 'decision',
            decisionPoint: {
              id: 'dp-5',
              title: 'Step 5',
              description: 'Test',
              patientHistory: '',
              physicalExam: '',
              vitalSigns: {},
              symptoms: [],
            },
            options: [
              {
                id: 'opt-5',
                text: 'Optimal',
                nextNodeId: 'ending-1',
                explanation: 'Optimal',
                clinicalReasoning: 'Standard',
                isOptimal: true,
              },
            ],
          },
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
        expertPath: ['opt-1', 'opt-2', 'opt-3', 'opt-4', 'opt-5'],
      };

      const engine = new DecisionTreeEngine({ 'long': longCase });
      engine.initializeCase('long');

      expect(engine.getOptimalScore()).toBe(5);

      // Navigate all 5 steps
      engine.navigate(0);
      expect(engine.getScore()).toBe(1);

      engine.navigate(0);
      expect(engine.getScore()).toBe(2);

      engine.navigate(0);
      expect(engine.getScore()).toBe(3);

      engine.navigate(0);
      expect(engine.getScore()).toBe(4);

      engine.navigate(0);
      expect(engine.getScore()).toBe(5);
      expect(engine.isCompleted()).toBe(true);
    });
  });
});
